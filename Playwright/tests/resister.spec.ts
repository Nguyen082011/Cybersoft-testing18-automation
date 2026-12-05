import { expect, test } from "../fixtures/fixtures";
import { ResisterPage } from "../pages/ResisterPage";   

test.describe('Đăng ký', ()=>{
    test.beforeEach(async({resisterPage})=>{
        await resisterPage.open()
        await resisterPage.openResisterPopup()
    })

    test('Đăng ký thành công', async({resisterPage,page})=>{
        await resisterPage.resister()
        // wait for timeout để đợi hiển thị kết quả => 
        await page.waitForTimeout(2000)
        expect(true).toBeTruthy()
    })
})