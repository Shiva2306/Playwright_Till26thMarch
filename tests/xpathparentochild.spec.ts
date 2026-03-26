

//1) parent to child

//parent tag/child tag - when child elements are directly associated with parent element

//parent tag//child tag - when child elements are directly & indirectly associated with parent element

//select[@id="Form_getForm_Country"]//option[@value="Argentina"]


//2) child to parent

//input[@id="input-firstname"]//parent::div


//3) child to grand parent

//a[text()="Login"]//ancestor::aside[@id="column-right"]

//4) child element to its preceding sibling

//input[@id="input-email"]/preceding-sibling::label

//5) child element traversing to its following sibling

//label[@for="input-email"]//following-sibling::input[@id="input-email"]




