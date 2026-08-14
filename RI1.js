const Steve = {
    nome: 'Steve Rogers',
    codinome: 'Capitão América',
    armaPrincipal: 'Escudo',
    velocidade: 85,
    forca: 75,
    resistencia: 80,
    descricao:function(){
        return "Nome do personagem: "+ this.nome+"\n"
        +'Codinome do personagem: '+this.codinome+"\n"
        +'Arma Principal: '+this.armaPrincipal+"\n"
        +'Nível de Velocidade: '+this.velocidade+"\n"
        +'Nível de Força: '+this.forca+"\n"
        +'Nível de Resistência: '+this.resistencia
    }
}
const Tony = {
    nome: 'Tony Stark',
    codinome: 'Homem de Ferro',
    armaPrincipal: 'Armadura',
    velocidade: 95,
    forca: 85,
    resistencia: 90,
    descricao:function(){
        return "Nome do personagem: "+ this.nome+"\n"
        +'Codinome do personagem: '+this.codinome+"\n"
        +'Arma Principal: '+this.armaPrincipal+"\n"
        +'Nível de Velocidade: '+this.velocidade+"\n"
        +'Nível de Força: '+this.forca+"\n"
        +'Nível de Resistência: '+this.resistencia
    }
}
const Thor = {
    nome: 'Thor Odinson',
    codinome: 'Thor',
    armaPrincipal: 'martelo',
    velocidade: 90,
    forca: 90,
    resistencia: 85,
    descricao:function(){
        return "Nome do personagem: "+ this.nome+"\n"
        +'Codinome do personagem: '+this.codinome+"\n"
        +'Arma Principal: '+this.armaPrincipal+"\n"
        +'Nível de Velocidade: '+this.velocidade+"\n"
        +'Nível de Força: '+this.forca+"\n"
        +'Nível de Resistência: '+this.resistencia
    }
}
const Natasha = {
    nome: 'Natasha Romanoff',
    codinome: 'Viúva Negra',
    armaPrincipal: 'inteligência',
    velocidade: 85,
    forca: 75,
    resistencia: 80,
    descricao:function(){
        return "Nome do personagem: "+ this.nome+"\n"
        +'Codinome do personagem: '+this.codinome+"\n"
        +'Arma Principal: '+this.armaPrincipal+"\n"
        +'Nível de Velocidade: '+this.velocidade+"\n"
        +'Nível de Força: '+this.forca+"\n"
        +'Nível de Resistência: '+this.resistencia
    }
}
const Bruce = {
    nome: 'Bruce Banner',
    codinome: 'Hulk',
    armaPrincipal: 'força',
    velocidade: 65,
    forca: 95,
    resistencia: 90,
    descricao:function(){
        return "Nome do personagem: "+ this.nome+"\n"
        +'Codinome do personagem: '+this.codinome+"\n"
        +'Arma Principal: '+this.armaPrincipal+"\n"
        +'Nível de Velocidade: '+this.velocidade+"\n"
        +'Nível de Força: '+this.forca+"\n"
        +'Nível de Resistência: '+this.resistencia
    }
}
const Clint = {
    nome: 'Clint Barton',
    codinome: 'Gavião Atqueiro',
    armaPrincipal: 'arco e flecha',
    velocidade: 60,
    forca: 65,
    resistencia: 70,
    descricao:function(){
        return "Nome do personagem: "+ this.nome+"\n"
        +'Codinome do personagem: '+this.codinome+"\n"
        +'Arma Principal: '+this.armaPrincipal+"\n"
        +'Nível de Velocidade: '+this.velocidade+"\n"
        +'Nível de Força: '+this.forca+"\n"
        +'Nível de Resistência: '+this.resistencia
    }
}
const Thanos = {
    nome: 'Thanos',
    codinome: 'Thanos',
    armaPrincipal: 'força',
    velocidade: 70,
    forca: 95,
    resistencia: 90,
    descricao:function(){
        return "Nome do personagem: "+ this.nome+"\n"
        +'Codinome do personagem: '+this.codinome+"\n"
        +'Arma Principal: '+this.armaPrincipal+"\n"
        +'Nível de Velocidade: '+this.velocidade+"\n"
        +'Nível de Força: '+this.forca+"\n"
        +'Nível de Resistência: '+this.resistencia
    }
}

const personagens = [Steve, Tony, Thor, Natasha, Bruce, Clint, Thanos]

for (let i = 0; i < personagens.length; i++) {
    personagens[i].poder = personagens[i].velocidade 
    + personagens[i].forca 
    + personagens[i].resistencia;
}

for (let i = 0; i < personagens.length; i++) {
    for (let j = i+1; j < personagens.length; j++){
        console.log(personagens[i].descricao())
        console.log(personagens[j].descricao())
        console.log(personagens[i].codinome, "X", personagens[j].codinome)

        if (personagens[i].poder > personagens[j].poder) {
            console.log("Vencedor: " + personagens[i].codinome)
        } else if (personagens[j].poder > personagens[i].poder) {
            console.log("Vencedor: " + personagens[j].codinome)
        } else {
            console.log("Empate!")
        }
    }
}


