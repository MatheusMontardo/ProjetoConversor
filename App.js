import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  Pressable,
  onChangeText,
  StyleSheet,
  Text,
  TextInput,
  TouchableHighlight,
  TouchableOpacity,
  View,
} from "react-native";

export default function App() {
  const [valor, setValor] = useState("");
  const [resultado, setResultado] = useState("");

  const converteDolar = () => {
    let valorFloat = parseFloat(valor);
    setResultado(`${valorFloat.toFixed(2)}`);
  };

  const converteM = () => {
    let valorFloat = parseFloat(valor);
    setResultado(`${valorFloat * 100}`);
  };

  const converteKm = () => {
    let valorFloat = parseFloat(valor);
    setResultado(`${valorFloat * 1000}`);
  };

  const converteTemp = () => {
    let valorFloat = parseFloat(valor);
    valorFloat = valorFloat * 1.8 + 32;

    setResultado(`${valorFloat}`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>Conversor do Matheus</Text>

      <View style={styles.inputs}>
        <View style={styles.caixaInforme}>
          <Text style={styles.textoInformativo}>Informe um valor</Text>

          <TextInput
            style={styles.inputTexto}
            placeholder="Insira o valor a ser convertido"
            onChangeText={(novoValor) => setValor(novoValor)}
          ></TextInput>
        </View>

        <View style={styles.botoes}>
          <Pressable style={styles.pressionavel} onPress={converteM}>
            <Text style={styles.textoBotao}>Converter M em CM</Text>
          </Pressable>
          <Pressable style={styles.pressionavel} onPress={converteKm}>
            <Text style={styles.textoBotao}>Converter KM em Metros</Text>
          </Pressable>
          <Pressable style={styles.pressionavel} onPress={converteDolar}>
            <Text style={styles.textoBotao}>Converter Real para Dolar</Text>
          </Pressable>
          <Pressable style={styles.pressionavel} onPress={converteTemp}>
            <Text style={styles.textoBotao}>Converter C° em F°</Text>
          </Pressable>
        </View>
        <View style={styles.caixaResultado}>
          <Text style={styles.textoResultado}>{resultado} </Text>
        </View>

        <StatusBar style="auto" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    fontFamily: "verdana",
    flex: 1,
    backgroundColor: "#d6ebc6ff",
    alignItems: "center",
  },
  inputs: {
    marginTop: "10%",
    width: "80%",
    display: "flex",
    alignItems: "center",
  },
  inputTexto: {
    height: "20px",
    width: "100%",
    borderWidth: 1,
    borderColor: "black",
    marginTop: "5%",
    backgroundColor: "#c5ebd6ff",
  },
  pressionavel: {
    borderWidth:2,
    borderRadius: 10,
    borderColor: "#347250ff",
    width: "80%",
    height: 50,
    backgroundColor: "#54bb82ff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginTop: "1%",

  },
  textoBotao: {
    color: "black",
    fontSize: 19,
  },
  botoes: {
    width: "100%",
    display: "flex",
    alignItems: "center",
    marginTop: "5%",

  },
  textoResultado: {
    height: "20px",
    padding: 10,
   
    display: "flex",
    justifyContent: "center",
    fontSize: 22,
  },
  caixaResultado: {
    backgroundColor: "#54bb82ff",
    marginTop: "10%",
    width: 150,
    height: 150,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderWidth:2,
    borderRadius: 10,
    borderColor: "#347250ff",
  },
  textoInformativo: {
    fontSize: 20,
  },
  logo: {
    fontSize: 50,
    marginTop: "15%",
    textAlign:"center",
    width: "80%",
    backgroundColor: "#54bb82ff",
    borderWidth:2,
    borderRadius: 10,
    borderColor: "#347250ff",
  },
  caixaInforme: {
    display: "flex",
    alignItems: "center",
    width: "80%",
    backgroundColor: "#54bb82ff",
    padding:15,
    borderWidth:2,
    borderRadius: 10,
    borderColor: "#347250ff",
  },
});

// Descrição da Atividade:
// Crie uma aplicação Conversora que implemente as seguintes regras:
// Dois inputs para receber os valores;
// Botões para no mínimo as 4 operações:
//      Metros → Centímetros
//      Quilômetros → Metros
//      Celsius → Fahrenheit
//      Dólares → Reais
// Exibição do resultado da operação selecionada.
// Critérios de Avaliação:
// 4,0 - Produção/Desenvolvimento em aula
// 2,0 - Funcionalidade dos recursos
// 2,0 - Organização do código
// 2,0 - Criatividade e design

// Entrega:
// Código-fonte completo em um repositório GitHub;
// Ou, pasta compactada (sem a pasta node_modules) aqui no classroom.
