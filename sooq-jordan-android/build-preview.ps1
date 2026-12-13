$ErrorActionPreference = 'Stop'
$env:JAVA_HOME = 'C:/tools/jdk-21'
$sdk = 'C:/Android/sdk'
$tools = "$sdk/build-tools/36.0.0"
$platform = "$sdk/platforms/android-36/android.jar"
$project = (Resolve-Path $PSScriptRoot).Path
$main = Join-Path $project 'app/src/main'
$out = Join-Path $project 'preview'
$stage = Join-Path $out 'build'
New-Item -ItemType Directory -Force -Path $stage,"$stage/classes","$stage/dex" | Out-Null

function Invoke-AndroidTool($Executable, $Arguments) {
    & $Executable @Arguments
    if ($LASTEXITCODE -ne 0) { throw "$Executable exited with code $LASTEXITCODE" }
}

Invoke-AndroidTool "$tools/aapt2.exe" @('compile','--dir',"$main/res",'-o',"$stage/resources.zip")
(Get-Content -Raw "$main/AndroidManifest.xml").Replace('<manifest ', '<manifest package="com.sooqjordan.android" ') |
    Set-Content -Encoding utf8 "$stage/AndroidManifest.xml"
Invoke-AndroidTool "$tools/aapt2.exe" @('link','-I',$platform,'--manifest',"$stage/AndroidManifest.xml",
    '--rename-manifest-package','com.sooqjordan.android','--min-sdk-version','24','--target-sdk-version','36',
    '--version-code','1','--version-name','1.0','-o',"$stage/resources.apk","$stage/resources.zip")
Invoke-AndroidTool "$env:JAVA_HOME/bin/javac.exe" @('--release','8','-classpath',$platform,'-d',
    "$stage/classes","$main/java/com/sooqjordan/android/MainActivity.java")
Invoke-AndroidTool "$env:JAVA_HOME/bin/jar.exe" @('cf',"$stage/classes.jar",'-C',"$stage/classes",'.')
Invoke-AndroidTool "$tools/d8.bat" @('--min-api','24','--lib',$platform,'--output',"$stage/dex","$stage/classes.jar")
Copy-Item -Force "$stage/resources.apk" "$stage/unaligned.apk"
Add-Type -AssemblyName System.IO.Compression.FileSystem
$zip = [System.IO.Compression.ZipFile]::Open("$stage/unaligned.apk", 'Update')
try {
    [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip,"$stage/dex/classes.dex",'classes.dex') | Out-Null
} finally { $zip.Dispose() }
Invoke-AndroidTool "$tools/zipalign.exe" @('-f','4',"$stage/unaligned.apk","$stage/aligned.apk")
$testKey = Join-Path $stage 'preview.jks'
if (!(Test-Path -LiteralPath $testKey)) {
    Invoke-AndroidTool "$env:JAVA_HOME/bin/keytool.exe" @('-genkeypair','-noprompt','-keystore',$testKey,
        '-storepass','android','-keypass','android','-alias','androiddebugkey','-keyalg','RSA','-keysize','2048',
        '-validity','10000','-dname','CN=Android Debug,O=Android,C=US')
}
$apk = Join-Path $out 'SooqJordan-preview.apk'
Invoke-AndroidTool "$tools/apksigner.bat" @('sign','--ks',$testKey,'--ks-pass','pass:android','--out',$apk,"$stage/aligned.apk")
Invoke-AndroidTool "$tools/apksigner.bat" @('verify','--verbose',$apk)
Invoke-AndroidTool "$tools/aapt.exe" @('dump','badging',$apk)

