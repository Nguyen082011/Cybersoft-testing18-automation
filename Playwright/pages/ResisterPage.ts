import { Locator, Page } from "@playwright/test";

// tạo interface ResisterInfo
    interface ResisterInfo{
        name:string
        email:string
        password:string
        phone:string
        birthday:string
        gender:string
    }

export class ResisterPage {
    readonly page:Page
    readonly userMenuIcon:Locator
    readonly dialog:Locator
    readonly nameInput:Locator
    readonly emailInput:Locator
    readonly passwordInput:Locator
    readonly phoneInout:Locator
    readonly birthdayInout:Locator
    readonly genderSelect:Locator
    readonly resisterBtn:Locator
    readonly resisterMenuItem:Locator

    constructor(page:Page){
        this.page=page
        this.userMenuIcon=page.locator('nav button:has(img)')   //thẻ này có chứa cả button, img, span
        this.resisterMenuItem=page.getByRole('button', {name:'Đăng ký'})
        this.dialog=page.getByRole('dialog')
        this.nameInput=this.dialog.locator('input#name')
        // <label for="name" class="" title=""><span class="block  text-sm font-medium text-gray-900">Name</span></label>
        // nếu thẻ label có for trùng với id thẻ input => getByLabel() sẽ tìm được inout đó
        this.nameInput=this.dialog.getByLabel('Name')
        this.emailInput=this.dialog.getByLabel('Email')
        this.passwordInput=this.dialog.getByLabel('Password')
        this.phoneInout=this.dialog.getByLabel('Phone number')
        this.birthdayInout=this.dialog.getByPlaceholder('Chọn ngày sinh')
        // có thể dùng getByLabel
        this.genderSelect=this.dialog.getByLabel('Gender')
        this.resisterBtn=this.dialog.getByRole('button', {name:'Đăng ký'})
    }

    open=async():Promise<void>=>{
        await this.page.goto('https://demo5.cybersoft.edu.vn/')
    }

    // mở popup đăng ký
    openResisterPopup= async():Promise<void>=>{
        await this.userMenuIcon.click()
        await this.resisterMenuItem.click()
    }
    // đăng ký với các thông tin
    // note: nếu tạo đối tượng có nhiều tham số => nên tạo 1 object chứa các tham số
    // b1: tạo interface ResisterInfo
    // b2: tạo data
    createData=():ResisterInfo=>{
        return {
            name: 'Nguyen Van Test',
            email: `test_${Date.now()}@gmail.com`,
            password: 'Test@123',
            phone: '0987654323',
            birthday: '10/10/2000',
            gender: 'Nam'
        }
    }
    
    resister=async():Promise<void>=>{
        let data=this.createData()
        await this.nameInput.fill(data.name)
        await this.emailInput.fill(data.email)
        await this.passwordInput.fill(data.password)
        await this.phoneInout.fill(data.phone)
        // birthday bấm vào ô input birthday và điền ngày sinh
        await this.birthdayInout.click()
        await this.birthdayInout.fill(data.birthday)
        await this.birthdayInout.press('Enter')
        // gender cũng bấm vào ô select rồi chọn option Nam
        await this.genderSelect.click() //hiện dropdown
        // dropdown có nhiều option, mỗi option có title => getByTitle
        // dropdown chưa có define trong ResisterPage nên dùng page để tìm option title
        await this.page.getByTitle(data.gender).click()
        await this.resisterBtn.click()
    }
}