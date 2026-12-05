package pages;

import io.appium.java_client.android.AndroidDriver;

public class LoginPage extends BasePage{
//    locator
    private static final String UserNameInput="test-Username";
    private static final String PasswordInput="test-Password";
    private static final String LoginButton="test-LOGIN";

    public LoginPage(AndroidDriver driver){
        super(driver);
    }
//    action
    public void login(String username,String password){
        typeText(UserNameInput,username);
        typeText(PasswordInput,password);
        tap(LoginButton);
    }
}
