 window.addEventListener("load", function () {
  document.getElementById("preloader").style.display = "none";
  document.getElementById("content").style.display = "block";
 });

  var url = 'https://wati-integration-prod-service.clare.ai/v2/watiWidget.js?32330';
                var s = document.createElement('script');
                s.type = 'text/javascript';
                s.async = true;
                s.src = url;
                var options = {
                "enabled":true,
                "chatButtonSetting":{
                    "backgroundColor":"#00e785",
                    "ctaText":"Chat with us",
                    "borderRadius":"25",
                    "marginLeft": "0",
                    "marginRight": "20",
                    "marginBottom": "20",
                    "ctaIconWATI":false,
                    "position":"right"
                },
                "brandSetting":{
                    "brandName":"ABC GLOBAL COMPANY",
                    "brandSubTitle":"undefined",
                    "brandImg":"https://www.wati.io/wp-content/uploads/2023/04/Wati-logo.svg",
                    "welcomeText":"Hello!\nwelcome to ABC GLOBAL COMPANY",
                    "messageText":"Hello, %0A I have a question about {{page_link}}",
                    "backgroundColor":"#00e785",
                    "ctaText":"Chat with us",
                    "borderRadius":"25",
                    "autoShow":false,
                    "phoneNumber":"2349034934707"
                }
                };
                s.onload = function() {
                    CreateWhatsappChatWidget(options);
                };
                var x = document.getElementsByTagName('script')[0];
                x.parentNode.insertBefore(s, x);
                

                 function showSideBar(){
                            const check = document.querySelector(".shop-nav");
                            check.style.display = 'block'
                        }
    
                        function hideSideBar(){
                            const shop = document.querySelector(".shop-nav");
                            shop.style.display = 'none'
    
                        }