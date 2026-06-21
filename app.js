const board=document.querySelector('.board')
let turn ='o'
let total_turn=0;
let board_array=['E','E','E','E','E','E','E','E','E']
let winner = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];
function checkwinner()
{
    for(let [index1,index2,index3] of winner)
    {
        if(board_array[index1]!='E'&&board_array[index1]==board_array[index2]&&board_array[index2]==board_array[index3])
        return 1;
    }
    return 0;
}
printer=(event)=>{
    total_turn++;
    const ele=event.target
    if(board_array[ele.id]=='E'){
   if(turn=='o')
   {
    ele.innerHTML='o'
     board_array[ele.id]='o'
    if(checkwinner()){
        document.getElementById('winningMessage').innerHTML='winner is o'
        board.removeEventListener('click',printer)
        return
    }
    turn ='x'
   
   }
   else
   {
    ele.innerHTML='x'
      board_array[ele.id]='x'
      if(checkwinner()){
        document.getElementById('winningMessage').innerHTML='winner is x'
        board.removeEventListener('click',printer)
        return
    }
    turn='o'
   }
    if(total_turn==9)
    {
         document.getElementById('winningMessage').innerHTML = "Match is Draw";
        board.removeEventListener('click',printer);
    }
 }
}
board.addEventListener('click',printer);


const Restart = document.getElementById("restartButton");
Restart.addEventListener('click',()=>{
   const cell = document.getElementsByClassName('cell');

   Array.from(cell).forEach((value)=>{
     value.innerHTML = "";
   })


   turn = "O";
   total_turn = 0;
   board_array = new Array(9).fill("E");
   document.getElementById('winningMessage').innerHTML = "";
   board.addEventListener('click',printer);

})
