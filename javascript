//   <!-- --------js for toggle menu--------- -->
    
        var MenuItems = document.getElementById("MenuItems");

        MenuItems.style.maxHeight = "0px";

        function menutoggle(){
            if(MenuItems.style.maxHeight == "0px")
            {
                MenuItems.style.maxHeight = "200px";
            }
            else
            {
                MenuItems.style.maxHeight = "0px";
            }
        }
    

    // <!-- // script ganti gambar -->
    
        var ProductImg = document.getElementById("ProductImg");
        var SmallImgs = document.getElementsByClassName("small-img");

        for (let i = 0; i < SmallImgs.length; i++) {
            SmallImgs[i].onclick = function() {
                ProductImg.src = SmallImgs[i].src;
            }
        }
    

// popup
    var LoginForm = document.getElementById("LoginForm");
    var RegForm = document.getElementById("RegForm");
    var Indicator = document.getElementById("Indicator");

    function login() {
        document.getElementById("LoginForm").classList.add("active");
        document.getElementById("RegForm").classList.remove("active");
        document.getElementById("Indicator").style.transform = "translateX(0)";
    }

    function register() {
    document.getElementById("RegForm").classList.add("active");
    document.getElementById("LoginForm").classList.remove("active");
    document.getElementById("Indicator").style.transform = "translateX(100px)";
    }