// import test, { expect } from "@playwright/test";
import { expect, test } from "../fixtures/fixtures";
import { HomePage } from "../pages/Homepage";
import * as allure from "allure-js-commons";
// Note: nên save logic tạo page vào trong fixture của playwright(ưu tiên cao) hoặc beforeEach()
// để tránh lap95
// tập hợp các logic quan trọng playwright
// 
test.describe("HomePage", ()=>{
    test.beforeEach(async({homePage})=>{
        await allure.epic("Website");
        await allure.feature("Homepage");
        await test.step("Mở homepage", async()=>{
            await homePage.open();
        });
    });

    test('Kiểm tra xuất hiện logo, icon, địa danh', async({homePage})=>{
        await allure.story("Home");
        await allure.severity("critical");
        await test.step("Kiểm tra xuất hiện logo, icon, địa danh", async()=>{
            const isVisible=await homePage.checkHomePage()
            expect(isVisible).toBeTruthy()
        });
    })
    test("Kiểm tra xuất hiện menu trên page Hone", async ({homePage})=>{
        await allure.story("Home");
        await allure.severity("minor");
        // const homePage=new HomePage(page)
        await test.step("Kiểm tra xuất hiện menu trên page Hone", async()=>{
            const isVisible=await homePage.checkHomeMenu()
            expect(isVisible).toBeTruthy()
        });    
    })
    test("Kiểm tra xuất hiện h1 trên page Home", async ({homePage}) => {
        // const homePage = new HomePage(page)
        await allure.story("Home");
        await allure.severity("critical");
        await test.step("Kiểm tra xuất hiện h1 trên page Home", async()=>{
            const isVisible = await homePage.checkHeading()
            expect(isVisible).toBeTruthy()
        });    
    })
    test("kiểm tra thành phố trên Home Page", async({homePage})=>{
        await allure.story("Home");
        await allure.severity("critical");
        await test.step("Kiểm tra xuất hiện h1 trên page Home", async()=>{
            const isVisible = await homePage.checkCity()
            expect(isVisible).toBeTruthy()
        });    
    })
    test("Kiểm tra nút trên HomePage", async({homePage})=>{
        await allure.story("Home");
        await allure.severity("critical");
        await test.step("Kiểm tra nút trên HomePage", async()=>{
            const isVisible = await homePage.checkHomeButton()
            expect(isVisible).toBeTruthy()
        });        
    })
    test("Kiểm tra nút search", async({homePage})=>{
        await allure.story("Home");
        await allure.severity("critical");
        await test.step("Kiểm tra nút search", async()=>{
            const isVisible=await homePage.checkSearBtn()
            expect(isVisible).toBeTruthy()
        });        
    })
})
