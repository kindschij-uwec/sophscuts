document.addEventListener('DOMContentLoaded', function(){

    if (window.innerWidth < 1000) {

        var components = document.querySelectorAll('.gallery');

        for(let i = 0; i < components.length; i++){
            let component = components[i];
            let items = component.querySelectorAll('.item2');
            let current = 0;

            items[current].classList.add('active');

            component.querySelector('.left').addEventListener('click', function(){
                items[current].classList.remove('active');

                current--;
                if(current < 0) current = items.length - 1;

                items[current].classList.add('active');
            });

            component.querySelector('.right').addEventListener('click', function(){
                items[current].classList.remove('active');

                current++;
                if(current >= items.length) current = 0;

                items[current].classList.add('active');
            });
        }
    }
});