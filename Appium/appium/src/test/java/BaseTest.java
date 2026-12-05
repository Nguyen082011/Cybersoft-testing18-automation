
import io.appium.java_client.android.AndroidDriver;
import io.appium.java_client.android.options.UiAutomator2Options;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.BeforeMethod;

import java.io.File;
import java.net.MalformedURLException;
import java.net.URL;
import java.nio.file.Paths;
import java.time.Duration;

public class BaseTest {
    //    define địa chỉ appium server localhost
    private static final String APPIUM_SERVER = "http://127.0.0.1:4723";

    //    define đường dẫn .apk để gửi appium server
    private static final String APP_PATH = Paths.get("apps", "Android.SauceLabs.Mobile.Sample.app.2.7.1.apk")
            .toAbsolutePath().toString();

    protected AndroidDriver driver;

    //    setUp session start device ảo cho từng test
    @BeforeMethod
    public void setUp() throws MalformedURLException {
        UiAutomator2Options options = new UiAutomator2Options()
                .setPlatformName("Android") // tên hệ điều hành
                .setAutomationName("UiAutomator2") // driver appium dùng cho android
                .setDeviceName("emulator")
                .setApp(APP_PATH) // appium tự cài app .apk
                .setAppWaitActivity("*")
                .setAppWaitDuration(Duration.ofSeconds(60))
                .setNewCommandTimeout(Duration.ofSeconds(120));

//        gửi yêu cầu tạo session tới appium server
        driver = new AndroidDriver(new URL(APPIUM_SERVER), options);
    }
    //    tearDown session sau khi test xong
    @AfterMethod(alwaysRun = true)
    public void tearDown() {
        if (driver != null) {
            driver.quit();
        }
    }
}
