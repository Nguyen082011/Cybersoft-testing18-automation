import { Locator, Page } from "@playwright/test";

export class LoginPage{
    readonly page:Page
    readonly userMenuIcon:Locator
    readonly LoginMenuItem:Locator
    readonly dialog:Locator     //popup Login
    // trong popup Login
    readonly emailInput:Locator
    readonly passwordInput:Locator
    readonly loginButton:Locator

    constructor(page:Page){
        this.page=page
        // this.userMenuIcon=page.locator('//img[@src="https://cdn-icons-png.flaticon.com/512/6596/6596121.png"]')
        this.userMenuIcon=page.locator('nav button:has(img)')   //thẻ này có chứa cả button, img, span
        this.LoginMenuItem=page.getByRole('button', {name:'Đăng nhập'})
        // popup đang dùng thẻ div có role là dialog
        // từ dialog này tìm các thẻ con bên trong
        this.dialog=page.getByRole('dialog')
        // <label for="email" class="block mb-2 text-sm font-medium text-gray-900 ">Email</label>
        this.emailInput=this.dialog.getByLabel('Email')
        // <input type="text" id="email" name="email" class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 " placeholder="Vui lòng nhập tài khoản" value="">
        this.emailInput=this.dialog.locator('input#email')
        // this.emailInput=this.dialog.locator('input[@id="email"]')
        this.passwordInput=this.dialog.locator('input#password')
        this.loginButton=this.dialog.getByRole('button', {name:'Đăng nhập'})
    }

    open=async():Promise<void>=>{
        await this.page.goto('https://demo5.cybersoft.edu.vn/')
    }
    // mở popup Login, click vào icon user->click vào menu item đăng nhập
    openLoginPopup=async():Promise<void>=>{
        await this.userMenuIcon.click()
        await this.LoginMenuItem.click()
    }

    // login với email và password
    login=async(email:string, password:string):Promise<void>=>{
        await this.emailInput.fill(email)
        await this.passwordInput.fill(password)
        await this.loginButton.click()
    }
}