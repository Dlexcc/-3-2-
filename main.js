    

let imageInput = document.getElementById('imageInput');
let titleInput = document.getElementById('titleInput');
let button = document.getElementById('button');
let gallery = document.getElementById('gallery');

button.onclick = () => {

    let imageLink = imageInput.value.trim();
    let title = titleInput.value.trim();


    if (!imageLink || !title) {
        alert('Поле пустое');
        return;
    }

    let div = document.createElement('div');


    let img = document.createElement('img');
    img.src = imageLink;
    img.width = 200;

 
    let h3 = document.createElement('h3');
    h3.innerText = title;

    
    div.append(img, h3);

    gallery.appendChild(div);

 
    imageInput.value = '';
    titleInput.value = '';
};

