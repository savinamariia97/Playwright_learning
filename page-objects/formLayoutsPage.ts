import {Page} from "@playwright/test";
import { HelperBase } from "./helperBase";

export class FormLayoutsPage extends HelperBase {

    //private readonly page: Page

    constructor(page: Page){
        super(page)
        //this.page = page
    }

    async sumbitUsingTheGridFormWithCredentialsAndSelectOption(email: string, password: string, optionText: string){
        const usingTheGridForm = this.page.locator('nb-card', {hasText: "Using the Grid"})
        await usingTheGridForm.getByRole('textbox', {name: "Email"}).fill(email)
        await usingTheGridForm.getByRole('textbox', {name: "Password"}).fill(password)
        await usingTheGridForm.getByRole('radio', {name: optionText}).check({force: true})
        await usingTheGridForm.getByRole('button').click()
    }
    
    /**
     * this method fill out the Inline form with user details 
     * @param name - should be first and last name
     * @param email - valid email for the test user
     * @param rememberMe - true or false if user session to be safed
     */
    async sumbitInLineFormWithNameEmailAndCheckbox(name: string, email: string, rememberMe: boolean){
        const InLineForm = this.page.locator('nb-card', {hasText: "Inline form"})
        await InLineForm.getByRole('textbox', {name: "Jane Doe"}).fill(name)
        await InLineForm.getByRole('textbox', {name: "Email"}).fill(email)
        if(rememberMe)
            await InLineForm.getByRole('checkbox').check({force: true})
        await InLineForm.getByRole('button').click()
    }
}