const todoList = [{
        name: 'make dinner',
        date: '2022-12-23'
},{
         name: 'watch tv',
         date: '2021-05-22'
        }];

renderTodoList();

function renderTodoList(){
        
        let todoListhtml = ' ';

        todoList.forEach((todoObject , index)=>{
                        const {name , date} = todoObject;
                        const html = `
        <div>${name}</div>
        <div> ${date}</div>
          <button class="btt js-delete" 
          >Delete</button>     
        `;
                        todoListhtml += html ;
        });
             

                document.querySelector('.js-div').
                innerHTML = todoListhtml ;

                document.querySelectorAll('.js-delete')
                .forEach((deleteButton,index)=>{
                       deleteButton.addEventListener('click', ()=>{todoList.splice(index, 1);
             renderTodoList() ;
        })   
                })
}

document.querySelector('.js-add').addEventListener('click', ()=>{
        todo();
});


function todo(){
        const inputElement = document.querySelector('.js-input');
        const name = inputElement.value;

         const dateElement = document.querySelector('.js-date');
                 const date = dateElement.value;

        
        todoList.push({
                //name: name;
                //date:date;
                name ,
                date
        }); 

        inputElement.value = '';

        renderTodoList();
}
console.log(todoList);

