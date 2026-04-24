import { ScrollView, Text, View } from 'react-native';
import Cabecalho from '../componentes/Cabecalho'
import CartaoTopico from '../componentes/CartaoTopico'

type Topico = {
  nome: string;
  materiaVinculada: string;
  concluido: boolean;
};

// Criando o array com 4 itens
const topicos: Topico[] = [
  { 
    nome: 'Álgebra Linear', 
    materiaVinculada: 'Matemática', 
    concluido: true 
  },
  { 
    nome: 'Crase e Pontuação', 
    materiaVinculada: 'Português', 
    concluido: false 
  },
  { 
    nome: 'ArrayList e LinkedList', 
    materiaVinculada: 'Programação', 
    concluido: true 
  },
  { 
    nome: 'Regra de Três', 
    materiaVinculada: 'Matemática', 
    concluido: false 
  },
];

export default function TelaTopicos() {
    return (
    <ScrollView>
        <Cabecalho titulo="Tópicos" subtitulo="de estudo" />
        {topicos.map((topico) => (
            <CartaoTopico
                key={topico.nome}
                nome={topico.nome}
                materiaVinculada={topico.materiaVinculada}
                concluido={topico.concluido}
            />
        ))}
    </ScrollView>
    )
}