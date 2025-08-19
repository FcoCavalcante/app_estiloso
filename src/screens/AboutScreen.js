import React from "react";
import { ScrollView, View, Text, Image, StyleSheet, Button } from "react-native";

const AboutScreen = ({ navigation}) => {
    return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Sobre os Santos</Text>

      <Image 
        source={require('../assets/img/SaoFrancisco.jpg')} 
        style={styles.image} 
        resizeMode="cover"
      />
      <Text style={styles.subtitle}>São Francisco de Assis</Text>
      <Text style={styles.text}>
        São Francisco de Assis foi um religioso italiano, fundador da Ordem dos Franciscanos. 
        É conhecido pela sua simplicidade e amor à natureza.
      </Text>

      <Image 
        source={require('../assets/img/SantaTeresa.jpg')} 
        style={styles.image} 
        resizeMode="cover"
      />
      <Text style={styles.subtitle}>Santa Teresa de Ávila</Text>
      <Text style={styles.text}>
        Santa Teresa foi uma mística, escritora e reformadora carmelita. 
        Suas obras são marcos da literatura espiritual.
      </Text>

      <Image 
        source={require('../assets/img/SantaJosefinaBakhita.jpg')} 
        style={styles.image} 
        resizeMode="contain"
      />
      <Text style={styles.subtitle}>Santa Josefina Bakhita</Text>
      <Text style={styles.text}>
        Santa Josefina Bakhita foi uma sudanesa sequestrada e vendida como escrava ainda criança. 
        Após anos de sofrimento, foi libertada na Itália, onde se tornou freira canossiana. 
        Exemplo de fé, perdão e dignidade humana, foi canonizada em 2000 por João Paulo II, 
        sendo símbolo contra a escravidão moderna.
      </Text>

      <Image 
        source={require('../assets/img/SaoJosedeCupertino.jpeg')} 
        style={styles.image} 
        resizeMode="contain"
      />
      <Text style={styles.subtitle}>São José de Cupertino</Text>
      <Text style={styles.text}>
        São José de Cupertino, também conhecido como Giuseppe Desa, 
        foi um frade franciscano italiano, nascido em 17 de junho de 1603 e falecido em 18 de setembro de 1663. 
        Ele é venerado como santo pela Igreja Católica e é conhecido por sua vida mística, 
        marcada por fenômenos como levitação e êxtases, além de visões e aparições sobrenaturais. 
        São José de Cupertino é considerado o padroeiro dos estudantes em dificuldades, especialmente durante exames. 
      </Text>

      <Image 
        source={require('../assets/img/SantaDulce.jpg')} 
        style={styles.image} 
        resizeMode="cover"
      />
      <Text style={styles.subtitle}>Santa Dulce</Text>
      <Text style={styles.text}>
        Conhecida como Irmã Dulce ou Santa Dulce dos Pobres, foi uma freira brasileira e santa da Igreja Católica, lembrada por suas obras de caridade e assistência aos pobres e necessitados, tanto que foi apelidada Anjo bom da Bahia.
        Em 2011 foi beatificada pelo enviado especial do Papa Bento XVI, Dom Geraldo Majella Agnelo, em Salvador, e canonizada em 13 de outubro de 2019 pelo papa Francisco com o título de Santa Dulce dos Pobres, sendo a primeira santa nascida no Brasil.
      </Text>

      <Button title="Voltar" onPress={() => navigation.goBack()} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 40,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#2e86de',
  },
  subtitle: {
    fontSize: 22,
    fontWeight: '600',
    marginTop: 20,
    marginBottom: 8,
    color: '#34495e',
  },
  text: {
    fontSize: 16,
    color: '#555',
    lineHeight: 22,
    marginBottom: 20,
  },
  image: {
    width: 375,
    height: 500,
    borderRadius: 10,
    alignSelf: 'center',
  },
});

export default AboutScreen;