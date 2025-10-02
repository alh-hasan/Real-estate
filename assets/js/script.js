let mobile_nav_social = document.getElementById('mobile-nav-social');
let aside = document.getElementById('aside');

mobile_nav_social.addEventListener('click' , function(){

    if(aside.style.right == '0px') {

        aside.style.right = "-250px";

    } else {

        aside.style.right = "0px";

    }

});

document.addEventListener('click',function(event) {
    if(!aside.contains(event.target)&& event.target != mobile_nav_social) {
        aside.style.right = "-250px";
    }
});