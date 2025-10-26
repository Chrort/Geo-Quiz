const land = document.getElementById("land");
const count = document.getElementById("count");

let data = {
    qE:[
        {l:"Frankreich", c:"Paris"},
        {l:"Italien", c:"Rom"},
        {l:"Polen", c:"Warschau"},
        {l:"Ver. Königreich", c:"London"},
        {l:"Portugal", c:"Lissabon"},
        {l:"Österreich", c:"Wien"},
        {l:"China", c:"Peking"},
        {l:"Ägypten", c:"Kairo"},
        {l:"Argentinien", c:"Buenos Aires"},
        {l:"Australien", c:"Canberra"},
        {l:"Belgien", c:"Brüssel"},
        {l:"Brasilien", c:"Brasília"},
        {l:"Deutschland", c:"Berlin"},
        {l:"USA", c:"Washington D.C."},
        {l:"Bulgarien", c:"Sofia"},
        {l:"Chile", c:"Santiago de Chile"},
        {l:"Dänemark", c:"Kopenhagen"},
        {l:"Dschibuti", c:"Dschibuti"},
        {l:"El Salvador", c:"San Salvador"},
        {l:"Estland", c:"Tallinn"},
        {l:"Finland", c:"Helsinki"},
        {l:"Griechenland", c:"Athen"},
        {l:"Guatemala", c:"Guatemala-Stadt"},
        {l:"Guinea-Bissau", c:"Bissau"},
        {l:"Indien", c:"Neu-Delhi"},
        {l:"Irland", c:"Dublin"},
        {l:"Island", c:"Reykjavík"},
        {l:"Israel", c:"Jerusalem"},
        {l:"Japan", c:"Tokio"},
        {l:"Kanada", c:"Ottawa"},
        {l:"Südkorea", c:"Seoul"},
        {l:"Kuwait", c:"Kuwait"},
        {l:"Lettland", c:"Riga"},
        {l:"Litauen", c:"Vilnius"},
        {l:"Luxemburg", c:"Luxembourg"},
        {l:"Malediven", c:"Malé"},
        {l:"Mexiko", c:"Mexiko-Stadt"},
        {l:"Monaco", c:"Monaco"},
        {l:"Neuseeland", c:"Wellington"},
        {l:"Niederlande", c:"Amsterdam/Den Haag"},
        {l:"Norwegen", c:"Oslo"},
        {l:"Panama", c:"Panama-Stadt"},
        {l:"Rumänien", c:"Bukarest"},
        {l:"Russland", c:"Moskau"},
        {l:"San Marino", c:"San Marino"},
        {l:"São Tomé u. Príncipe", c:"São Tomé"},
        {l:"Schweden", c:"Stockholm"},
        {l:"Schweiz", c:"Bern"},
        {l:"Singapur", c:"Singapur"},
        {l:"Spanien", c:"Madrid"},
        {l:"Südafrika", c:"Bloemfontein/Pretoria/Kapstadt"},
        {l:"Tschechien", c:"Prag"},
        {l:"Tunesien", c:"Tunis"},
        {l:"Ukraine", c:"Kiew"},
        {l:"Ungarn", c:"Budapest"},
        {l:"Vatikanstadt", c:"Vatikanstadt"},
    ],
    qM:[
        {l:"Algerien", c:"Algier"},
        {l:"Tunesien", c:"Tunis"},
        {l:"Argentinien", c:"Buenos Aires"},
        {l:"Slowenien", c:"Ljubljana"},
        {l:"Bangladesch", c:"Dhaka"},
        {l:"Afghanistan", c:"Kabul"},
        {l:"Albanien", c:"Tirana"},
        {l:"Andorra", c:"Andorra la Vella"},
        {l:"Angola", c:"Luanda"},
        {l:"Aserbaidschan", c:"Baku"},
        {l:"Äthiopien", c:"Addis Abeba"},
        {l:"Belarus", c:"Minsk"},
        {l:"Bhutan", c:"Thimphu"},
        {l:"Bolivien", c:"Sucre/La Paz"},
        {l:"Bosnien u. Herzegowina", c:"Sarajevo"},
        {l:"Burkina Faso", c:"Ouagadougou"},
        {l:"Costa Rica", c:"San José"},
        {l:"Ecuador", c:"Quito"},
        {l:"Elfenbeinküste", c:"Yamoussoukro"},
        {l:"Fidschi", c:"Suva"},
        {l:"Georgien", c:"Tiflis"},
        {l:"Ghana", c:"Accra"},
        {l:"Haiti", c:"Port-au-Prince"},
        {l:"Indonesien", c:"Jakarta"},
        {l:"Irak", c:"Bagdad"},
        {l:"Iran", c:"Teheran"},
        {l:"Jamaika", c:"Kingston"},
        {l:"Jemen", c:"Sanaa/Aden"},
        {l:"Jordanien", c:"Amman"},
        {l:"Kambodscha", c:"Phnom Penh"},
        {l:"Kasachstan", c:"Astana"},
        {l:"Katar", c:"Doha"},
        {l:"Kenia", c:"Nairobi"},
        {l:"Kolumbien", c:"Bogotá"},
        {l:"D.R. Kongo", c:"Kinshasa"},
        {l:"Nordkorea", c:"Pjöngjang"},
        {l:"Kroatien", c:"Zagreb"},
        {l:"Kuba", c:"Havana"},
        {l:"Laos", c:"Vientiane"},
        {l:"Libanon", c:"Beirut"},
        {l:"Libyen", c:"Tripolis"},
        {l:"Liechtenstein", c:"Vaduz"},
        {l:"Madagaskar", c:"Antananarivo"},
        {l:"Malaysia", c:"Kuala Lumpur"},
        {l:"Malta", c:"Valletta"},
        {l:"Marokko", c:"Rabat"},
        {l:"Moldau", c:"Chişinău"},
        {l:"Mongolei", c:"Ulaanbaatar"},
        {l:"Montenegro", c:"Podgorica"},
        {l:"Myanmar", c:"Naypyidaw"},
        {l:"Namibiba", c:"Windhoek"},
        {l:"Nepal", c:"Kathmandu"},
        {l:"Niger", c:"Niamey"},
        {l:"Nordmazedonien", c:"Skopje"},
        {l:"Oman", c:"Maskat"},
        {l:"Pakistan", c:"Islamabad"},
        {l:"Palästina", c:"Ostjerusalem/Ramallah"},
        {l:"Papua-Neuguinea", c:"Port Moresby"},
        {l:"Paraguay", c:"Asunción"},
        {l:"Peru", c:"Lima"},
        {l:"Phillippinen", c:"Manila"},
        {l:"Saudi Arabien", c:"Riad"},
        {l:"Senegal", c:"Dakar"},
        {l:"Serbien", c:"Belgrad"},
        {l:"Slowakei", c:"Bratislava"},
        {l:"Somalia", c:"Mogadischu"},
        {l:"Sri Lanka", c:"Sri Jayewardenepura Kotte"},
        {l:"Sudan", c:"Khartum"},
        {l:"Südsudan", c:"Juba"},
        {l:"Syrien", c:"Damaskus"},
        {l:"Tansania", c:"Dodoma"},
        {l:"Thailand", c:"Bangkok"},
        {l:"Uganda", c:"Kampala"},
        {l:"Uruguay", c:"Montevideo"},
        {l:"Venezuela", c:"Caracas"},
        {l:"VAE", c:"Abu Dhabi"},
        {l:"Vietnam", c:"Hanoi"},
        {l:"Zentralafrikanische Rep.", c:"Bangui"},
        {l:"Zypern", c:"Nikosia"},
    ],
    qH:[
        {l:"Samoa", c:"Apia"},
        {l:"Osttimor", c:"Dili"},
        {l:"Burundi", c:"Gitega"},
        {l:"Lesotho", c:"Maseru"},
        {l:"Bahrain", c:"Manama"},
        {l:"Benin", c:"Porto Novo"},
        {l:"Antigua u. Barbuda", c:"St John's"},
        {l:"Äquatorialguinea", c:"Malabo"},
        {l:"Armenien", c:"Jerewan"},
        {l:"Bahamas", c:"Nassau"},
        {l:"Barbados", c:"Bridgetown"},
        {l:"Belize", c:"Belmopan"},
        {l:"Botswana", c:"Gaborone"},
        {l:"Brunei", c:"Bandar Seri Begawan"},
        {l:"Dominica", c:"Roseau"},
        {l:"Dominikanische Republik", c:"Santo Domingo"},
        {l:"Eritrea", c:"Asmara"},
        {l:"Eswatini", c:"Mbabane"},
        {l:"Gabun", c:"Libreville"},
        {l:"Gambia", c:"Banjul"},
        {l:"Grenada", c:"St George's"},
        {l:"Guinea", c:"Conakry"},
        {l:"Guyana", c:"Georgetown"},
        {l:"Honduras", c:"Tegucigalpa"},
        {l:"Kamerun", c:"Yaoundé"},
        {l:"Kap Verde", c:"Praia"},
        {l:"Kirgistan", c:"Bischkek"},
        {l:"Kiribati", c:"South Tarawa"},
        {l:"Komoren", c:"Moroni"},
        {l:"Republik Kongo", c:"Brazzaville"},
        {l:"Liberia", c:"Monrovia"},
        {l:"Malawi", c:"Lilongwe"},
        {l:"Mali", c:"Bamako"},
        {l:"Marshallinseln", c:"Majuro"},
        {l:"Mauretanien", c:"Nouakchott"},
        {l:"Mauritius", c:"Port Louis"},
        {l:"Mikronesien", c:"Palikir"},
        {l:"Mosambik", c:"Maputo"},
        {l:"Nauru", c:"Yaren"},
        {l:"Nicaragua", c:"Managua"},
        {l:"Nigeria", c:"Abuja"},
        {l:"Palau", c:"Ngerulmud"},
        {l:"Ruanda", c:"Kigali"},
        {l:"St. Kitts u. Nevis", c:"Basseterre"},
        {l:"St. Lucia", c:"Castries"},
        {l:"St. Vincent u. die Grenadinen", c:"Kingstown"},
        {l:"Salomonen", c:"Honiara"},
        {l:"Sambia", c:"Lusaka"},
        {l:"Seychellen", c:"Victoria"},
        {l:"Sierra Leone", c:"Freetown"},
        {l:"Simbabwe", c:"Harare"},
        {l:"Suriname", c:"Paramaribo"},
        {l:"Tadschikistan", c:"Duschanbe"},
        {l:"Togo", c:"Lomé"},
        {l:"Tonga", c:"Nuku'alofa"},
        {l:"Trinidad u. Tobago", c:"Port of Spain"},
        {l:"Tschad", c:"N'Djamena"},
        {l:"Turkmenistan", c:"Aşgabat"},
        {l:"Tuvalu", c:"Funafuti"},
        {l:"Vanuatu", c:"Port Vila"},
    ]
}

console.log(localStorage.getItem("mode"))
let mode = localStorage.getItem("mode");
let rounds = localStorage.getItem("rounds")
let points = 0;
let oldQ = [];


class Game{
    constructor(mode, count){
        this.countR = count;
        this.countL = 0;
        this.ansBox;
        this.data;
        this.clicked = false;
        switch(mode){
            case 0:
                this.mode = "qE";
                break;
            case 1:
                this.mode = "qM";
                break;
            case 2:
                this.mode = "qH";
        };

    }

    nextQ(){
        console.log(mode)
        if(mode == 0){
            console.log("qe")
            this.data = data.qE.slice();
        }else if(mode == 1){
            console.log("qm")
            this.data = data.qM.slice();
        }else if(mode == 2){
            console.log("qh")
            this.data = data.qH.slice();
        };

        this.clicked = false;

        for(var k = 0; k < 4; k++){
            document.getElementById(`div${k}`).style.backgroundColor = "white";
        }

        for(var l = 0; l < oldQ.length; l++){
            this.data.splice(oldQ[l], 1);
        }

        let question = Math.floor(Math.random() * this.data.length);
        land.innerHTML = this.data[question].l;

        let divs = [0, 1, 2, 3];
        let ansR = this.data[question].c;
        let posR = Math.floor(Math.random() * divs.length);
        this.ansBox = posR;
        this.data.splice(question, 1);
        document.getElementById(`div${posR}`).innerHTML = ansR;
        divs.splice(posR, 1);

        let answersW = [];
        for(var i = 0; i < 3; i++){
            let x = Math.floor(Math.random() * this.data.length);
            answersW[i] = this.data[x].c;
            this.data.splice(x, 1);
        }
        for(var j = 0; j < 3; j++){
            let y = Math.floor(Math.random() * divs.length);
            document.getElementById(`div${divs[y]}`).innerHTML = answersW[j];
            divs.splice(y, 1);
        }
        oldQ.push(question);

        this.countL++;
        count.innerHTML = `${this.countL} / ${this.countR}`

    }
    check(id){
        if(!this.clicked){
            if(id == this.ansBox){
                for(var l = 0; l < 4; l++){
                    document.getElementById(`div${l}`).style.backgroundColor = "tomato"
                };
                document.getElementById(`div${this.ansBox}`).style.backgroundColor = "green";
                switch(this.mode){
                    case "qE":
                        points++;
                        break;
                    case "qM":
                        points += 2;
                        break;
                    case "qH":
                        points += 4;
                        break;          
                }
            }else{
                for(var l = 0; l < 4; l++){
                    document.getElementById(`div${l}`).style.backgroundColor = "tomato"
                };
                document.getElementById(`div${this.ansBox}`).style.backgroundColor = "rgb(159, 255, 144)";
                document.getElementById(`div${id}`).style.backgroundColor = "red";
            }
        }
        this.clicked = true;
    }
    next(){
        if(this.clicked){
            if(this.countL == this.countR){
                game.end();
            }else{
                game.nextQ();
            }
        }
    }
    end(){
        localStorage.setItem("points", points);
        localStorage.setItem("rounds", rounds);
        localStorage.setItem("mode", mode);
        window.location.href = "/end/end.html";
    }
}

const game = new Game(mode, rounds);
game.nextQ();

document.addEventListener('keyup', e => {
    if (e.code === 'Space') {
      game.next();
    }
  });