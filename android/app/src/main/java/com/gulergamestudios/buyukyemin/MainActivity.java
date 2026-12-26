package com.gulergamestudios.buyukyemin;

import android.os.Build;
import android.os.Bundle;
import android.webkit.WebView;

import com.getcapacitor.BridgeActivity;

/*
 * ANR (GPU yanıt vermiyor) önlemleri:
 * Play'deki ANR'lerin neredeyse tamamı ana iş parçacığının ThreadedRenderer.syncAndDrawFrame
 * içinde GPU'yu beklemesi (Redmi / Android 16 ağırlıklı). Capacitor, uygulama arka plana
 * geçtiğinde ya da üstüne tam ekran reklam açıldığında WebView çizimini durdurmuyor; oyun
 * görünmezken de GPU'ya iş gönderiliyor ve reklamın kendi WebView/video çizimiyle çakışıyor.
 * - Görünür değilken WebView'in çizimini ve animasyonlarını durdur (onPause / onResume).
 * - Görünmezken WebView işleyicisinin önceliğini düşür (sistem GPU'yu ön plandaki ekrana versin).
 */
public class MainActivity extends BridgeActivity {

    private WebView gameWebView() {
        try {
            return (bridge != null) ? bridge.getWebView() : null;
        } catch (Throwable t) {
            return null;
        }
    }

    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        WebView w = gameWebView();
        if (w != null && Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            try {
                w.setRendererPriorityPolicy(WebView.RENDERER_PRIORITY_IMPORTANT, true);
            } catch (Throwable ignored) {
            }
        }
    }

    @Override
    public void onPause() {
        super.onPause();
        WebView w = gameWebView();
        if (w != null) {
            try {
                w.onPause();
            } catch (Throwable ignored) {
            }
        }
    }

    @Override
    public void onResume() {
        super.onResume();
        WebView w = gameWebView();
        if (w != null) {
            try {
                w.onResume();
            } catch (Throwable ignored) {
            }
        }
    }
}
