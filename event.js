document.getElementById('btn-user-info')
    .addEventListener('click', function () {
        const userInfo = document.getElementById('user-info');
        userInfo.innerHTML = 'User logged in successfully.';

    });




//add event listener in button
document.getElementById('btn-update')
    .addEventListener('click', function () {
        //get input element
        const nameInfo = document.getElementById('input-name');
        //get input element value
        name = nameInfo.value;
        //set the value in p tag
        const nameP = document.getElementById('user-name');
        nameP.innerText = name;
    });

//add even listener to the button
document.getElementById('btn-add-comment')
    .addEventListener('click', function () {
        //new comment receive
        const commentBoxEl = document.getElementById('commentBox');
        const newComment = commentBoxEl.value;
        //create new element and set the new comment as innerText
        const newElement = document.createElement('p');
        newElement.classList.add('comment');
        newElement.innerText = newComment;
        //find the perent and set the new element as a child to the perent
        const commentContainer = document.getElementById('comment-container');
        commentContainer.appendChild(newElement);
        //reset the commentbox after submit the comment
        commentBoxEl.value = '';
    });

//attribute remove and set via js
document.getElementById('input-delete')
    .addEventListener('keyup', function (event) {
        const text = event.target.value;
        const btnDelete = document.getElementById('btn-delete');
        if (text === 'delete') {
            btnDelete.removeAttribute('disabled');
        }
        else {
            btnDelete.setAttribute('disabled', true);
        }
    });