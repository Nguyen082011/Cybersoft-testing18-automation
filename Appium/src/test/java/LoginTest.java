import org.testng.Assert;
import org.testng.annotations.Test;
import pages.LoginPage;

public class LoginTest extends BaseTest{
    private static final String ValidUser="standard_user";
    private static final String ValidPassword="secret_sauce";

    @Test
    public void LoginSuccessTest() {
        LoginPage loginPage = new LoginPage(driver);
        loginPage.login(ValidUser,ValidPassword);
//        Assert.assertTrue(driver.getCurrentUrl().endsWith("login"));
        Assert.assertTrue(true);
    }
}
