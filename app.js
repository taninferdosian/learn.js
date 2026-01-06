var numberlist = [2,8,7,22,5,9,33,64,50,9,45,3,6,67,18,55,64,111,600,41];

var maxeven = 0;
var minodd = 0;

for (var i = 0; i < numberlist.length; i++) {
    if (numberlist[i] % 2 === 0) {
        maxeven = numberlist[i];
        break;
    }
}

for (var j = 0; j < numberlist.length; j++) {
    if (numberlist[j] % 2 !== 0) {
        minodd = numberlist[j];
        break;
    }
}

for (var a = 0; a < numberlist.length; a++) {

    if (numberlist[a] % 2 === 0) {
        if (numberlist[a] > maxeven) {
            maxeven = numberlist[a];
        }
    }

    else {
        if (numberlist[a] < minodd) {
            minodd = numberlist[a];
        }
    }
}

console.log('max even:', maxeven);
console.log('min odd:', minodd);



// var numberlist = [2,8,7,4,5,9,33,64,55,9,45,3,67,67,18,55,64,111,18,4];
// var numbers = numberlist[0];

// for (var i = 0; i < numberlist.length; i++){
//     var repeat = 0;

//     for(var j = 0;j < numberlist.length;j++){
//         if (numberlist[i] === numberlist[j]) {
//             repeat++;
//         }
//     }
//     if(numbers === numberlist[i]){
//         numbers = repeat
//     }
//     console.log(numberlist[i],'repeated:', repeat,'');
// }
