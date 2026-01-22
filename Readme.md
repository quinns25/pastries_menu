web service primary url:
https://pastries-menu.onrender.com

retrieve all cards:
https://pastries-menu.onrender.com/allpastries

add card:
https://pastries-menu.onrender.com/allpastry

{
"pastries_name":"Newyork cheesecake",
"pastries_pic":"https://wp-odai.wamazing.com/media/wp-content/uploads/sites/2/2023/07/nyperfectcheese_sub3.jpg.webp"
}

update card:
https://pastries-menu.onrender.com/updatepastry

{
"idpastries":3,
"pastries_name":"brownies",
"pastries_pic":"https://www.cookingclassy.com/wp-content/uploads/2019/05/brownies-22.jpg"
}

delete card using GET:
https://pastries-menu.onrender.com/deletepastry/4

delete card using POST:
https://pastries-menu.onrender.com/deletepastry

{
"idpastries":3
}