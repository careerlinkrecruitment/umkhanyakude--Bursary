/*====================================*
* HAMBURGER MENU
*====================================*/

const menuBtn =
document.getElementById("menuBtn");

const closeBtn =
document.getElementById("closeBtn");

const drawer =
document.getElementById("drawer");

const overlay =
document.getElementById("overlay");


/*====================================*
* OPEN MENU
*====================================*/

if(menuBtn){

    menuBtn.addEventListener(
        "click",
        function(){

            drawer.classList.add("show");

            overlay.classList.add("show");

        }
    );

}


/*====================================*
* CLOSE MENU
*====================================*/

function closeMenu(){

    drawer.classList.remove("show");

    overlay.classList.remove("show");

}


if(closeBtn){

    closeBtn.addEventListener(
        "click",
        closeMenu
    );

}


if(overlay){

    overlay.addEventListener(
        "click",
        closeMenu
    );

}


/*====================================*
* ACCORDION
*====================================*/

const accordions =
document.querySelectorAll(
    ".accordion"
);


accordions.forEach(
    function(accordion){

        accordion.addEventListener(
            "click",
            function(){

                const currentItem =
                this.parentElement;


                const isOpen =
                currentItem.classList.contains(
                    "active"
                );


                /* Close all */

                document
                .querySelectorAll(
                    ".menu-item"
                )
                .forEach(
                    function(item){

                        item.classList.remove(
                            "active"
                        );

                    }
                );


                /* Open selected */

                if(!isOpen){

                    currentItem.classList.add(
                        "active"
                    );

                }

            }
        );

    }
);