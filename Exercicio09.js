let matriz = [];

for(let l=0;l<=2;l++){
    matriz[l] = [];
    for(let c=0;c<=3;c++){
    
        matriz[l][c] =Number(prompt(`Qual a nota da equipe ${l+1} no trimestre ${c+1}`));
    
  }
}
let maior=matriz[0][0];
let maior1=matriz[1][0];
let maior2=matriz[2][0];

    for(let c=0;c<=3;c++){
   
     if(matriz[0][c]>maior){
        maior=matriz[0][c]
    }
    if(matriz[1][c]>maior1){
        maior1=matriz[1][c]
    }
    if(matriz[2][c]>maior2){
        maior2=matriz[2][c];
    } 
  }
  
console.log(`A maior nota da equipe 1 é ${maior}`);
console.log(`A maior nota da equipe 2 é ${maior1}`);
console.log(`A maior nota da equipe 3 é ${maior2}`);