package com.geison.capi;

import android.app.Activity;
import android.graphics.Color;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

/** Envoltorio: abre el juego publicado en internet. Cada mejora publicada aparece sola. */
public class MainActivity extends Activity {
    static final String URL = "https://geisoncontreras.github.io/Cuida-tu-capibara-/";
    WebView web;

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        web = new WebView(this);
        web.setBackgroundColor(Color.parseColor("#7fc77a"));
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);      // partidas guardadas (localStorage)
        s.setDatabaseEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setCacheMode(WebSettings.LOAD_NO_CACHE);   // siempre pide la versión nueva; sin internet usa la copia del service worker
        s.setUseWideViewPort(true);
        s.setLoadWithOverviewMode(true);
        web.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) { return false; }
            @Override public void onPageFinished(WebView v, String url) {
                // sin el recuadro azul al tocar
                v.evaluateJavascript("(function(){var s=document.createElement('style');s.textContent='*{-webkit-tap-highlight-color:transparent!important;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}';document.head.appendChild(s);})()", null);
            }
            @Override public void onReceivedError(WebView v, WebResourceRequest r, WebResourceError e) {
                if (r.isForMainFrame()) {
                    v.loadDataWithBaseURL(null,
                        "<html><body style='margin:0;height:100vh;display:flex;align-items:center;justify-content:center;"
                        + "background:#7fc77a;font:20px sans-serif;color:#2b3a22;text-align:center'>"
                        + "<div>Capi necesita internet la primera vez.<br><br>"
                        + "<button style='font-size:20px;padding:10px 24px;border-radius:14px;border:0;background:#ffd84a' "
                        + "onclick=\"location.href='" + URL + "'\">Reintentar</button></div></body></html>",
                        "text/html", "utf-8", null);
                }
            }
        });
        setContentView(web);
        web.clearCache(true);
        if (b != null) web.restoreState(b); else web.loadUrl(URL);
        pantallaCompleta();
    }

    void pantallaCompleta() {
        if (Build.VERSION.SDK_INT >= 30) {
            getWindow().setDecorFitsSystemWindows(false);
            WindowInsetsController c = getWindow().getInsetsController();
            if (c != null) {
                c.hide(WindowInsets.Type.statusBars() | WindowInsets.Type.navigationBars());
                c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            }
        } else {
            getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN);
        }
    }

    @Override public void onWindowFocusChanged(boolean f) { super.onWindowFocusChanged(f); if (f) pantallaCompleta(); }
    @Override protected void onSaveInstanceState(Bundle o) { super.onSaveInstanceState(o); web.saveState(o); }
    @Override protected void onPause() { web.onPause(); super.onPause(); }   // Capi duerme: la página guarda en pagehide/visibilitychange
    @Override protected void onResume() { super.onResume(); web.onResume(); }
    @Override public void onBackPressed() { if (web.canGoBack()) web.goBack(); else moveTaskToBack(true); }
}
