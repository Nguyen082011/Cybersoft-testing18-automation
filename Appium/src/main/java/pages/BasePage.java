package pages;

import io.appium.java_client.AppiumBy;
import io.appium.java_client.android.AndroidDriver;
import org.openqa.selenium.By;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;

import java.time.Duration;

//BasePage class cha
//tạo môi trường device ảo, setup driver do BasePage
// tạo các hàm dùng chung: +đợi có điều kiện(xuất hện element), +đợi element sẵn sàng rồi click, +nhập data vào input,
//    +scroll đến element
public class BasePage {
    protected final AndroidDriver driver;
    public BasePage(AndroidDriver driver) {
        this.driver = driver;
    }
//    hàm đợi có điều kiện
    protected WebElement waitFor(String accId){
        By element = AppiumBy.accessibilityId(accId);
        return new WebDriverWait(driver, Duration.ofSeconds(30))
                .until(ExpectedConditions.visibilityOfElementLocated(AppiumBy.accessibilityId(accId)));
    }
//    ham nhập data vào input
    protected void typeText(String accId, String text){
       WebElement element = waitFor(accId);
//       clear các giá trị cũ
        element.clear();
        element.sendKeys(text);
    }
//    hàm click, trong appium hay dùng hàm tên tap để click
    protected  void tap(String accId){
        WebElement element = waitFor(accId);
        element.click();
    }
}
