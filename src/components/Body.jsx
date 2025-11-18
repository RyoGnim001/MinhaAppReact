import React from 'react'
import Accordion from 'react-bootstrap/Accordion';
import './Body.css'

export default function Body() {
  return (
    <div id='aba'>
         <Accordion defaultActiveKey="0" className="accordion-bg">
      <Accordion.Item eventKey="0">
        <Accordion.Header >Receita de Bolo de Fubá</Accordion.Header>
        <Accordion.Body>
          
<h4>
    Ingredientes Bolo de fubá
</h4>
<ul>
    
        <li>2 xícaras de chá de fubá</li>
        <li>1 xícara de chá de farinha de trigo</li>
        <li> 1 colher de sopa de fermento em pó</li>
        <li> 3 ovos</li>
        <li>1 xícara de chá de leite</li>
        <li>1 xícara de chá de óleo</li>
        <li>2 xícaras de chá de açúcar</li>
</ul>

<h4>
    Modo de Preparo
    Bolo de fubá
</h4>

    1 Com auxílio de uma peneira, coloque 2 xícaras de chá de fubá, 1 xícara de chá de farinha de trigo e 1 colher de sopa de fermento em pó em um recipiente. Misture e reserve.
    2 No liquidificador, coloque 3 ovos, 1 xícara de chá de leite, 1 xícara de chá de óleo e 2 xícaras de chá de açúcar. Bata até ficar homogêneo.
    3 Junte a mistura do liquidificador com os ingredientes peneirados e misture.
    4 Transfira a massa para uma forma untada com manteiga e polvilhada com fubá.
    5 Leve para assar em forno preaquecido a 180 graus Celsius por 30 minutos. 
        </Accordion.Body>
      </Accordion.Item>
      <Accordion.Item eventKey="1" >
        <Accordion.Header className="accordion-bg" >Receita de Lasanha</Accordion.Header>
        <Accordion.Body>
          

    <h4>Ingredientes</h4>
    <ul>
        <li>2 colheres (sopa) de óleo</li>
        <li>1 cebola média picada (150 g)</li>
        <li>00 g de patinho bovino moído</li>
        <li>2 tomates médios picados (300 g)</li>
        <li>2 caixinhas de polpa de tomate (1040 g)</li>
        <li>meia xícara (chá) de água (100 ml)</li>
        <li>2 sachês de Tempero SAZÓN® Laranja</li>
        <li>meia colher (chá) de sal</li>
        <li>1 pacote de massa de lasanha seca direto ao forno (250 g)</li>
        <li>200 g de presunto fatiado</li>
        <li>300 g de muçarela fatiada</li>
    </ul>
    
     <h4>Modo de preparo</h4>

    Em uma panela grande, coloque o óleo e leve ao fogo alto para aquecer. Junte a cebola e refogue por 2 minutos. Acrescente a carne, aos poucos, e frite por 10 minutos, ou até o líquido secar. Adicione o tomate e refogue por 3 minutos, ou até que comece a desmanchar.
    Junte a polpa de tomate, a água, o Tempero SAZÓN® e o sal, e deixe cozinhar em fogo baixo, com a panela semitampada, por 5 minutos, ou até encorpar levemente. Retire do fogo.
    Em um refratário retangular grande (23 x 35 cm), faça camadas com o molho, a massa, o presunto e a muçarela, intercalando e repetindo até finalizar com o molho e a muçarela.
    Cubra com papel-alumínio e leve ao forno médio (180 graus), preaquecido, por 20 minutos, ou até que a massa fique macia. Remova o papel-alumínio e volte ao forno por mais 5 minutos, ou até dourar o queijo.
    Retire do forno e sirva em seguida

        </Accordion.Body>
      </Accordion.Item>
    </Accordion>
    </div>
  )
}
