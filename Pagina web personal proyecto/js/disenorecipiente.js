function  calcularRecipiente() {
    presion =  parseFloat( document.querySelector('#Presion').value );
    diametro = parseFloat( document.querySelector('#Diametro').value );
    longitud = parseFloat( document.querySelector('#Longitud').value );
    material = parseFloat( document.querySelector('#Material').value );
    materia =  parseFloat(material);
    UTS = 0;
    Ys  = 0;
    
    /* Definir esfuerzos del material de acuerdo al tipo de material */

    switch(materia) {
        case 1:
            UTS = 415;
            Ys  = 230;  
        break;
        case 2:
            UTS = 450;
            Ys  = 275;  
        break;
        case 3:
            UTS = 485;
            Ys  = 275;  
        break;
        case 4:
            UTS = 415;
            Ys  = 220;  
        break;
        case 5:
            UTS = 485;
            Ys  = 260;  
        break;
    }

    /* Esfuerzo permisible */
    S = Math.min(UTS/3.5,Ys*2/3)
    /* Eficiencia de las juntas */

    eficiencia = document.querySelector("#Eficiencia").value;
    eficiencia = parseFloat(eficiencia);
    eta = 0;	
    switch(eficiencia) {
        case 1:
            eta = 1;
        break;
        case 2:
            eta = 0.85;
        break;
        case 3:
            eta = 0.75;
        break;
    }

    tcaltapas  = (presion*(diametro))/(2*eta*S - 0.2*presion);
    tcalcuerpo = (presion*(diametro/2))/(eta*S - 0.6*presion);

    tcaltapas =  tcaltapas / 0.0254;
    tcalcuerpo = tcalcuerpo / 0.0254;

    vthicknessbody = parseFloat(document.querySelector('#espesorcuerpocomercial').value);
    let tcomercialbody = 0;
    switch(vthicknessbody){
        case 1:
            tcomercialbody = 1/8;
        break;  
        case 2:
            tcomercialbody = 1/4;
        break;  
        case 3:
            tcomercialbody = 3/8;
        break;  
        case 4:
            tcomercialbody = 5/8;
        break;  
        case 5:
            tcomercialbody = 3/4;
        break;  
        case 6:
            tcomercialbody = 7/8;
        break;  
        case 7:
            tcomercialbody = 1;
        break;  
        case 8:
            tcomercialbody = 1 + 1/4;
        break;  
        case 9:
            tcomercialbody = 1 + 1/2;
        break;  
        case 10:
            tcomercialbody = 1 + 3/4;
        break;  
        case 11:
            tcomercialbody = 2;
        break;  

    }
    /* Espesor comercial de las tapas */
    vthicknesstapa = parseFloat( document.querySelector('#espesortapascomercial').value );
    tcomercialtapa = 0;
    switch(vthicknesstapa){
        case 1:
            tcomercialtapa = 1/8;
        break;  
        case 2:
            tcomercialtapa = 1/4;
        break;  
        case 3:
            tcomercialtapa = 3/8;
        break;  
        case 4:
            tcomercialtapa = 5/8;
        break;  
        case 5:
            tcomercialtapa = 3/4;
        break;  
        case 6:
            tcomercialtapa = 7/8;
        break;  
        case 7:
            tcomercialtapa = 1;
        break;  
        case 8:
            tcomercialtapa = 1 + 1/4;
        break;  
        case 9:
            tcomercialtapa = 1 + 1/2;
        break;  
        case 10:
            tcomercialtapa = 1 + 3/4;
        break;  
        case 11:
            tcomercialtapa = 2;
        break;  

    }

    if(tcomercialbody < tcalcuerpo) {
        document.querySelector('#espesorcalculadocuerpo').style.backgroundColor = 'rgb(255,199,206)';
        document.querySelector('#espesorcalculadocuerpo').style.color = 'rgb(156,0,6)';

    } else {
        document.querySelector('#espesorcalculadocuerpo').style.backgroundColor = 'rgb(198,239,206)';
        document.querySelector('#espesorcalculadocuerpo').style.color = 'rgb(0,97,0)';    
    }

    if(tcomercialtapa < tcaltapas) {
        document.querySelector('#espesorcalculadotapas').style.backgroundColor = 'rgb(255,199,206)';
        document.querySelector('#espesorcalculadotapas').style.color = 'rgb(156,0,6)';

    } else {
        document.querySelector('#espesorcalculadotapas').style.backgroundColor = 'rgb(198,239,206)';
        document.querySelector('#espesorcalculadotapas').style.color = 'rgb(0,97,0)';    
    }


    Vtapas  = (Math.PI/12)*(Math.pow(diametro + 2*tcomercialtapa*0.0254,3) - Math.pow(diametro,3));
    Vcuerpo = (Math.PI*longitud/4)*(Math.pow((diametro + 2*tcomercialbody*0.0254),2) - Math.pow(diametro,2));

    Vtotal = Vtapas + Vcuerpo;
    pesoVacio = 7800 * Vtotal;

    document.querySelector('#espesorcalculadotapas').value = tcaltapas.toFixed(4);
    document.querySelector('#espesorcalculadocuerpo').value = tcalcuerpo.toFixed(4);
    document.querySelector('#pesovacio').value =  pesoVacio.toFixed(0);

    /* Calcular volumen y peso del líquido */
    let Vtapas_liquido  = (Math.PI/12)*Math.pow(diametro,3);
    let Vcuerpo_liquido = (Math.PI*longitud/4)*Math.pow(diametro,2)
    let VTliquido = Vtapas_liquido + Vcuerpo_liquido;
    let densidad = document.querySelector('#Densidad').value;
    Pliquido = densidad * VTliquido;
    document.querySelector('#pesolleno').value = (pesoVacio + Pliquido).toFixed(0); 

}

function  calcularImc() {
    peso =  parseFloat( document.querySelector('#peso').value );
    altura = parseFloat( document.querySelector('#altura').value );

    /*IMC*/
    imc = (peso)/Math.pow(altura,2);
    document.querySelector('#imc').value = imc.toFixed(2);

    if (imc < 18.4){
    document.querySelector('#resultado').style.backgroundColor = 'rgb(171, 178, 185)';
    document.querySelector('#resultado').value = 'Insuficiente';
    document.querySelector('#resultado').style.color = 'rgb(156,0,6)';  
    }

    if (imc> 18.5 && imc < 24.9){
        document.querySelector('#resultado').style.backgroundColor = 'rgb(46, 204, 113)';
        document.querySelector('#resultado').value = 'Normal';
        document.querySelector('#resultado').style.color = 'rgb(253, 254, 254)';  
        }

    if (imc > 25 && imc < 29.9){
        document.querySelector('#resultado').style.backgroundColor = 'rgb(244, 208, 63)';
        document.querySelector('#resultado').value = 'Sobrepeso';
        document.querySelector('#resultado').style.color = 'rgb(46, 134, 193)';  
        }

    if (imc > 30 && imc < 34.9){
        document.querySelector('#resultado').style.backgroundColor = 'rgb(245, 176, 65)';
        document.querySelector('#resultado').value = 'Obesidad';
        document.querySelector('#resultado').style.color = 'rgb(46, 134, 193)';  
        }

    if (imc > 35 && imc < 39.9){
        document.querySelector('#resultado').style.backgroundColor = 'rgb(235, 152, 78)';
        document.querySelector('#resultado').value = 'Obesidad II';
        document.querySelector('#resultado').style.color = 'rgb(46, 134, 193)';  
        }

    if (imc > 40){
        document.querySelector('#resultado').style.backgroundColor = 'rgb(220, 118, 51)';
        document.querySelector('#resultado').value = 'Obesidad III';
        document.querySelector('#resultado').style.color = 'rgb(46, 134, 193)';  
        }
}

function conversortemperatura(){
    temperaturas =  parseFloat( document.querySelector('#temperaturas').value );
    tinicial =  parseFloat( document.querySelector('#tinicial').value );
    tfinal =  parseFloat( document.querySelector('#tfinal').value );
    
    switch(tinicial){
        case 1:
            if (tfinal == 1){
                conversion = temperaturas;
                document.querySelector('#conversion').value = conversion.toFixed(2);
            }

            if (tfinal == 2){
                conversion = (temperaturas * 9/5) + 32;
                document.querySelector('#conversion').value = conversion.toFixed(2);
            }
            if (tfinal == 3){
                conversion = temperaturas + 273.15;
                document.querySelector('#conversion').value = conversion.toFixed(2);
            }
            if (tfinal == 4){
                conversion = (temperaturas * 9/5) + 491.67;
                document.querySelector("#conversion").value = conversion.toFixed(2);
            }
        break;
        case 2:
            if (tfinal == 1){
                conversion = (temperaturas - 32) * 5/9;
                document.querySelector('#conversion').value = conversion.toFixed(2);
            }
            if (tfinal == 2){
                conversion = temperaturas;
                document.querySelector('#conversion').value = conversion.toFixed(2);
            }
            if (tfinal == 3){
                conversion = (temperaturas - 32) * 5/9 + 273.15;
                document.querySelector('#conversion').value = conversion.toFixed(2);
            }
            if (tfinal == 4){
                conversion = temperaturas + 459.67;
                document.querySelector('#conversion').value = conversion.toFixed(2);
            }
        break;
        case 3:
            if (tfinal == 1){
                conversion = temperaturas- 273.15;
                document.querySelector('#conversion').value = conversion.toFixed(2);
            }
            if (tfinal == 2){
                conversion = (temperaturas - 273.15) * 9/5 + 32;
                document.querySelector('#conversion').value = conversion.toFixed(2);
            }
            if (tfinal == 3){
                conversion = temperaturas;
                document.querySelector('#conversion').value = conversion.toFixed(2);
            }
            if (tfinal == 4){
                conversion = temperaturas * 1.8;
                document.querySelector('#conversion').value = conversion.toFixed(2);
            }
        break;
        case 4:
            if (tfinal == 1){
                conversion = (temperaturas - 491.67) *  5/9;
                document.querySelector('#conversion').value = conversion.toFixed(2);
            }
            if (tfinal == 2){
                conversion = temperaturas - 459.67;
                document.querySelector('#conversion').value = conversion.toFixed(2);
            }
            if (tfinal == 3){
                conversion = temperaturas * 5/9;
                document.querySelector('#conversion').value = conversion.toFixed(2);
            }
            if (tfinal == 4){
                conversion = temperaturas;
                document.querySelector('#conversion').value = conversion.toFixed(2);
            }
        break;
    }

}
    