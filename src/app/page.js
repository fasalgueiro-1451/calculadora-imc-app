'use client';
import React, { useState } from 'react';

export default function Home() {
  // 1. Variáveis de estado
  const [peso, setPeso] = useState('');
  const [altura, setAltura] = useState('');
  const [imc, setImc] = useState(null); 
  const [status, setStatus] = useState('');
  
  // 2. Função de cálculo
  const calcularIMC = () => {
    if (!peso || !altura) {
      setStatus('Por favor, insira o peso e a altura.');
      setImc(null);
      return;
    }

    // Usar ponto decimal e garantir que são números
    const alturaMetros = parseFloat(altura.replace(',', '.')); 
    const pesoKg = parseFloat(peso.replace(',', '.'));

    if (alturaMetros <= 0 || pesoKg <= 0) {
      setStatus('Peso e altura devem ser valores positivos.');
      setImc(null);
      return;
    }

    // FÓRMULA IMC
    const imcCalculado = pesoKg / (alturaMetros * alturaMetros);
    setImc(imcCalculado.toFixed(2));

    // Classificação
    if (imcCalculado < 18.5) {
      setStatus('Abaixo do peso');
    } else if (imcCalculado >= 18.5 && imcCalculado < 25) {
      setStatus('Peso normal');
    } else if (imcCalculado >= 25 && imcCalculado < 30) {
      setStatus('Sobrepeso');
    } else if (imcCalculado >= 30 && imcCalculado < 35) {
      setStatus('Obesidade Grau I');
    } else if (imcCalculado >= 35 && imcCalculado < 40) {
      setStatus('Obesidade Grau II (severa)');
    } else {
      setStatus('Obesidade Grau III (mórbida)');
    }
  };

  return (
    <div 
      style={{ 
        padding: '40px', 
        backgroundColor: '#1a1a1a', 
        minHeight: '100vh', 
        display: 'flex', 
        flexDirection: 'column',
        alignItems: 'center' 
      }}
    >
      <div style={{ maxWidth: '600px', width: '100%' }}>
        <h1 style={{ color: 'white', marginBottom: '30px', textAlign: 'center' }}>
          Calculadora de Índice de Massa Corporal (IMC)
        </h1>
        
        {/* CAMPO DE PESO */}
        <div style={{ marginBottom: '15px' }}>
          <label style={{ color: 'white', display: 'block', marginBottom: '5px' }}>
            Peso (kg):
          </label>
          <input
            type="number"
            value={peso}
            onChange={(e) => setPeso(e.target.value)}
            style={{ padding: '8px', fontSize: '16px', borderRadius: '4px', border: '1px solid #ccc', width: '100%', boxSizing: 'border-box' }}
          />
        </div>

        {/* CAMPO DE ALTURA */}
        <div style={{ marginBottom: '30px' }}>
          <label style={{ color: 'white', display: 'block', marginBottom: '5px' }}>
            Altura (m):
          </label>
          <input
            type="number"
            value={altura}
            onChange={(e) => setAltura(e.target.value)}
            style={{ padding: '8px', fontSize: '16px', borderRadius: '4px', border: '1px solid #ccc', width: '100%', boxSizing: 'border-box' }}
          />
        </div>

        {/* BOTÃO DE CÁLCULO */}
        <button 
          onClick={calcularIMC}
          style={{ 
            padding: '10px 20px', 
            fontSize: '18px', 
            backgroundColor: '#0070f3', 
            color: 'white', 
            border: 'none', 
            borderRadius: '5px', 
            cursor: 'pointer',
            width: '100%' 
          }}
        >
          Calcular IMC
        </button>

        {/* EXIBIÇÃO DO RESULTADO */}
        {imc && (
          <div style={{ color: 'white', marginTop: '30px', fontSize: '20px', padding: '15px', border: '1px solid #0070f3', borderRadius: '5px' }}>
            <p>Seu IMC é: <strong>{imc}</strong></p>
            <p>Classificação: <strong>{status}</strong></p>
          </div>
        )}
        
        {/* BLOCO DE INFORMAÇÕES DO IMC (ORIGINAL) */}
        <div style={{ color: 'white', marginTop: '50px', lineHeight: '1.6' }}>
          <h2 style={{ borderBottom: '1px solid #444', paddingBottom: '5px' }}>O que é o IMC?</h2>
          <p>
            O **IMC (Índice de Massa Corporal)** é um cálculo que relaciona o peso e a altura de uma pessoa para estimar se ela está dentro de uma faixa de peso saudável. Ele é calculado dividindo o peso em quilogramas pela altura em metros elevada ao quadrado (IMC = peso / altura²).
          </p>
          <p style={{ marginTop: '10px' }}>
            Os parâmetros do IMC são usados pela Organização Mundial da Saúde (OMS) para classificar o estado nutricional.
          </p>

          <h2 style={{ marginTop: '30px', borderBottom: '1px solid #444', paddingBottom: '5px' }}>Parâmetros do IMC (OMS)</h2>
          <table style={{ borderCollapse: 'collapse', width: '100%', marginTop: '15px', border: '1px solid #444' }}>
            <thead>
              <tr style={{ backgroundColor: '#222' }}>
                <th style={{ padding: '8px', border: '1px solid #444', textAlign: 'left' }}>Classificação</th>
                <th style={{ padding: '8px', border: '1px solid #444', textAlign: 'center' }}>IMC (kg/m²)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td style={{ padding: '8px', border: '1px solid #444' }}>Magreza</td><td style={{ padding: '8px', border: '1px solid #444', textAlign: 'center' }}>&lt; 18,5</td></tr>
              <tr><td style={{ padding: '8px', border: '1px solid #444' }}>Peso Normal</td><td style={{ padding: '8px', border: '1px solid #444', textAlign: 'center' }}>18,5 a 24,9</td></tr>
              <tr><td style={{ padding: '8px', border: '1px solid #444' }}>Sobrepeso</td><td style={{ padding: '8px', border: '1px solid #444', textAlign: 'center' }}>25,0 a 29,9</td></tr>
              <tr><td style={{ padding: '8px', border: '1px solid #444' }}>Obesidade Grau I</td><td style={{ padding: '8px', border: '1px solid #444', textAlign: 'center' }}>30,0 a 34,9</td></tr>
              <tr><td style={{ padding: '8px', border: '1px solid #444' }}>Obesidade Grau II (severa)</td><td style={{ padding: '8px', border: '1px solid #444', textAlign: 'center' }}>35,0 a 39,9</td></tr>
              <tr><td style={{ padding: '8px', border: '1px solid #444' }}>Obesidade Grau III (mórbida)</td><td style={{ padding: '8px', border: '1px solid #444', textAlign: 'center' }}>≥ 40,0</td></tr>
            </tbody>
          </table>
        </div>
        
        {/* NOVO BLOCO: RISCOS À SAÚDE */}
        <div style={{ color: 'white', marginTop: '50px', lineHeight: '1.6' }}>
          <h2 style={{ borderBottom: '1px solid #444', paddingBottom: '5px' }}>Riscos de Estar Abaixo do Peso (Magreza)</h2>
          <p>
            Estar **abaixo do Índice de Massa Corporal (IMC)** desejado pode levar a uma série de patologias e condições de saúde graves, devido principalmente à desnutrição e à carência de nutrientes essenciais.
          </p>
          <ul style={{ paddingLeft: '20px' }}>
            <li><strong>Desnutrição:</strong> A causa base de muitas outras complicações, resultante da ingestão insuficiente de calorias e nutrientes.</li>
            <li><strong>Problemas no sistema imunológico:</strong> A imunidade reduzida torna o organismo mais suscetível a infecções e doenças.</li>
            <li><strong>Problemas ósseos:</strong> Risco aumentado de **osteoporose** e fraturas.</li>
            <li><strong>Anemia e hipovitaminose:</strong> Carência de ferro e outras vitaminas essenciais, levando a cansaço e fraqueza.</li>
            <li><strong>Problemas de fertilidade:</strong> O baixo peso pode interferir no ciclo menstrual em mulheres.</li>
            <li><strong>Doenças psiquiátricas:</strong> Maior prevalência de **transtornos alimentares**, como anorexia nervosa, ou depressão.</li>
          </ul>
          <p style={{ marginTop: '15px', fontStyle: 'italic' }}>
            É importante ressaltar que o baixo peso nem sempre é sinônimo de saúde, e uma avaliação médica e nutricional é fundamental para o tratamento adequado.
          </p>

          <h2 style={{ marginTop: '50px', borderBottom: '1px solid #444', paddingBottom: '5px' }}>Riscos de Estar Acima do Peso (Sobrepeso e Obesidade)</h2>
          <p>
            Estar **acima do Índice de Massa Corporal (IMC)**, condição que varia de sobrepeso a obesidade, aumenta significativamente o risco de desenvolver uma série de patologias crônicas e outros problemas de saúde.
          </p>
          <ul style={{ paddingLeft: '20px' }}>
            <li><strong>Doenças Cardiovasculares e Metabólicas:</strong> Incluindo **Hipertensão arterial**, **Diabetes tipo 2** e **Doença arterial coronariana** (que aumenta o risco de ataque cardíaco e AVC).</li>
            <li><strong>Problemas Respiratórios e do Sono:</strong> Como a **Apneia obstrutiva do sono**.</li>
            <li><strong>Problemas Articulares:</strong> Como **Osteoartrite** e **artrose**, devido à sobrecarga nas articulações (joelhos e quadris).</li>
            <li><strong>Outras Condições:</strong> Risco aumentado de alguns tipos de **câncer**, **Refluxo esofágico**, e problemas psicológicos como a **depressão**.</li>
          </ul>
          <p style={{ marginTop: '15px', fontStyle: 'italic' }}>
            A obesidade é classificada pela OMS como uma doença crônico-degenerativa. A perda de apenas 5 a 10% do peso corporal já pode reduzir significativamente esses riscos à saúde.
          </p>
        </div>
      </div>
    </div>
  );
}