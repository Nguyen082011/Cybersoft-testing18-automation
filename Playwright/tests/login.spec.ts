import { expect, test } from "../fixtures/fixtures";
import { LoginPage } from "../pages/LoginPage";
// describe: tạo các nhóm test case có liên quan nhau
test.describe('Đăng nhập', ()=>{
    // vì login là popup nên test case phải mở vào trang web, mở popup login => dùng beforeEach()
    test.beforeEach(async({loginPage})=>{
        await loginPage.open()
        await loginPage.openLoginPopup()
    })

    // test case1: login thành công
    test("Login thành công", async({loginPage})=>{
        await loginPage.login('admin@gmail.com', '123456')
        // expect(true).toBeTruthy()   //tạm thời chạy từng step
        // kiểm tra xuất hiện admin icon user
        await expect(loginPage.userMenuIcon).toContainText('admin')
    })
})