package com.sooqjordan.android;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.WindowInsets;
import android.webkit.CookieManager;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.window.OnBackInvokedDispatcher;
import android.widget.FrameLayout;
import android.widget.Toast;
import java.util.Arrays;

public final class MainActivity extends Activity {
    private static final String HOME = "https://www.sooqjordan.com/";
    private static final int PICK_IMAGES = 1;
    private WebView site;
    private ValueCallback<Uri[]> pendingImages;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        FrameLayout frame = new FrameLayout(this);
        site = new WebView(this);
        frame.addView(site, new FrameLayout.LayoutParams(-1, -1));
        if (Build.VERSION.SDK_INT >= 30) {
            frame.setOnApplyWindowInsetsListener((view, insets) -> {
                Insets safe = insets.getInsets(WindowInsets.Type.systemBars()
                    | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
                view.setPadding(safe.left, safe.top, safe.right, safe.bottom);
                return insets;
            });
        }
        setContentView(frame);
        site.getSettings().setJavaScriptEnabled(true);
        site.getSettings().setDomStorageEnabled(true);
        site.getSettings().setAllowFileAccess(false);
        site.getSettings().setMixedContentMode(android.webkit.WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        CookieManager.getInstance().setAcceptThirdPartyCookies(site, false);

        site.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                if (!request.isForMainFrame()) return false;
                Uri url = request.getUrl();
                if (isSooqJordan(url)) return false;
                String scheme = url.getScheme();
                if ("https".equals(scheme) || "mailto".equals(scheme)
                    || "tel".equals(scheme) || "whatsapp".equals(scheme)) {
                    try {
                        startActivity(new Intent("tel".equals(scheme) ? Intent.ACTION_DIAL : Intent.ACTION_VIEW, url));
                    } catch (ActivityNotFoundException missingHandler) {
                        Toast.makeText(MainActivity.this, "لا يوجد تطبيق لفتح الرابط", Toast.LENGTH_SHORT).show();
                    }
                }
                return true;
            }
        });

        site.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback, FileChooserParams params) {
                if (!isSooqJordan(Uri.parse(view.getUrl() == null ? "" : view.getUrl()))) return false;
                if (pendingImages != null) pendingImages.onReceiveValue(null);
                pendingImages = callback;
                Intent picker = new Intent(Intent.ACTION_OPEN_DOCUMENT)
                    .addCategory(Intent.CATEGORY_OPENABLE)
                    .setType("image/*")
                    .putExtra(Intent.EXTRA_ALLOW_MULTIPLE, params.getMode() == FileChooserParams.MODE_OPEN_MULTIPLE);
                try {
                    startActivityForResult(picker, PICK_IMAGES);
                } catch (ActivityNotFoundException missingPicker) {
                    finishImageSelection(null);
                }
                return true;
            }
        });

        if (Build.VERSION.SDK_INT >= 33) {
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(
                OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::goBack);
        }
        if (state == null || site.restoreState(state) == null) site.loadUrl(HOME);
    }

    private static boolean isSooqJordan(Uri url) {
        String host = url.getHost();
        return "https".equals(url.getScheme())
            && ("sooqjordan.com".equalsIgnoreCase(host) || "www.sooqjordan.com".equalsIgnoreCase(host))
            && (url.getPort() == -1 || url.getPort() == 443);
    }

    @Override
    protected void onActivityResult(int request, int result, Intent data) {
        super.onActivityResult(request, result, data);
        if (request != PICK_IMAGES) return;
        Uri[] picked = WebChromeClient.FileChooserParams.parseResult(result, data);
        Uri[] images = picked == null ? null : Arrays.stream(picked)
            .filter(uri -> "content".equals(uri.getScheme()) && isImage(uri))
            .toArray(Uri[]::new);
        finishImageSelection(images == null || images.length == 0 ? null : images);
    }

    private boolean isImage(Uri uri) {
        String type = getContentResolver().getType(uri);
        return type != null && type.startsWith("image/");
    }

    private void finishImageSelection(Uri[] images) {
        if (pendingImages == null) return;
        ValueCallback<Uri[]> callback = pendingImages;
        pendingImages = null;
        callback.onReceiveValue(images);
    }

    @Override
    protected void onSaveInstanceState(Bundle state) {
        super.onSaveInstanceState(state);
        site.saveState(state);
    }

    @Override
    public void onBackPressed() {
        goBack();
    }

    private void goBack() {
        if (site.canGoBack()) site.goBack();
        else finish();
    }

    @Override
    protected void onDestroy() {
        finishImageSelection(null);
        ((FrameLayout) site.getParent()).removeView(site);
        site.destroy();
        super.onDestroy();
    }
}
