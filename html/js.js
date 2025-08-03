function main () {
   
    let container = document.getElementById("container");

    let box = make_box(0);

    container.appendChild(box);

    let dot = make_dot();
    const target_box = 'box-7';
    dot.setAttribute("target", target_box);
    dot.classList.add(target_box);

    box.appendChild(dot);

    for (var i = 1 ; i < 16; i++) {
       let box = make_box(i);
       container.appendChild(box);

    }

    window.onresize = windowResizeFunction;

}

function make_box(index) {
    let div = document.createElement('div');

    div.textContent = ' ';


    div.id = index;
    div.classList.add('puzzle-box');
    div.classList.add('box-' + index);

    return div;
}

function make_dot() {
    let div = document.createElement('div');

    div.textContent = ' ';

    div.classList.add('dot');
    return div;
}

var timeoutId = undefined;
function windowResizeFunction () {

    if (typeof timeoutId === "number") {
        clearTimeout(timeoutId);
    }

    timeoutId = setTimeout(handleResize, 200);
}

function handleResize() {
    let dot = document.querySelector('.dot');
    const dot_box = dot.getBoundingClientRect();
    let target = dot.getAttribute("target");
    let boxes = document.querySelectorAll('.puzzle-box');
    console.log(dot_box);
    for (box of boxes) {
        if (box.classList.contains(target)) {
            console.log("found it", box);
            const box_box = box.getBoundingClientRect();
            console.log(box_box);
            const box_x2 = box_box.x + box_box.width;
            if (
                (dot_box.x > box_box.x) 
                && (dot_box.x < box_x2)
            ) {
                const shifted_dot_y = dot_box.y + box_box.height;

                console.log("horzontal bounds match", shifted_dot_y, box_box.y );
                if (
                    (dot_box.y < box_box.y) 
                    && (
                        shifted_dot_y > box_box.y
                        
                    )
                ) {
                    console.log("match!!!!!!!!!!!!!!!!!!!!!!!!!!!!");
                    dot.classList.remove(target);
                    let box_id = box.id;
                    let new_target = "box-" + ((5 + parseInt(box_id)) % 16);
                    console.log(box_id, new_target);
                    dot.classList.add(new_target);
                    dot.setAttribute("target", new_target);
                    box.appendChild(dot);

                }
            }
        }
    } 

}

main();