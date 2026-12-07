package fr.almeldawy.hisnalmuslim;

import android.graphics.Color;
import android.os.Bundle;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        // Barres d'Android (heure, batterie, navigation) en vert, avec des icônes claires
        int vert = Color.parseColor("#1f5f4a");
        getWindow().getDecorView().setBackgroundColor(vert);
        getWindow().setStatusBarColor(vert);
        getWindow().setNavigationBarColor(vert);
        WindowInsetsControllerCompat c = WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
        c.setAppearanceLightStatusBars(false);
        c.setAppearanceLightNavigationBars(false);
    }
}
