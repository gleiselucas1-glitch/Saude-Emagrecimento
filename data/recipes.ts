
import { Recipe } from '../types';

export const recipes: Recipe[] = [
  {
    id: 1,
    name: 'Salada Caesar com Frango Grelhado',
    category: 'Saladas',
    time: 25,
    servings: 2,
    ingredients: ['2 filés de frango', 'Alface romana', 'Croutons', 'Queijo parmesão ralado', 'Molho Caesar light'],
    instructions: [
      'Tempere e grelhe os filés de frango. Fatie em tiras.',
      'Lave e pique a alface romana.',
      'Em uma tigela, misture a alface, o frango, os croutons e o queijo parmesão.',
      'Regue com o molho Caesar light e sirva imediatamente.'
    ],
    image: 'salad.jpg'
  },
  {
    id: 2,
    name: 'Sopa de Abóbora com Gengibre',
    category: 'Sopas',
    time: 40,
    servings: 4,
    ingredients: ['1kg de abóbora', '1 cebola picada', '2 dentes de alho', '1 pedaço de gengibre ralado', '1 litro de caldo de legumes', 'Sal e pimenta a gosto'],
    instructions: [
      'Cozinhe a abóbora até ficar macia. Reserve.',
      'Refogue a cebola, o alho e o gengibre.',
      'Bata a abóbora cozida com o refogado e o caldo de legumes no liquidificador.',
      'Leve a mistura ao fogo, tempere com sal e pimenta e cozinhe por mais 5 minutos.'
    ],
    image: 'soup.jpg'
  },
  {
    id: 3,
    name: 'Frango ao Curry com Leite de Coco',
    category: 'Prato Principal',
    time: 35,
    servings: 3,
    ingredients: ['500g de peito de frango em cubos', '1 cebola', '2 dentes de alho', '1 colher de sopa de curry em pó', '200ml de leite de coco light', 'Coentro fresco'],
    instructions: [
      'Refogue a cebola e o alho. Adicione o frango e doure.',
      'Acrescente o curry e misture bem.',
      'Adicione o leite de coco e cozinhe em fogo baixo por 15 minutos.',
      'Finalize com coentro fresco picado e sirva com arroz integral.'
    ],
    image: 'chicken.jpg'
  },
  {
    id: 4,
    name: 'Salmão Grelhado com Aspargos',
    category: 'Prato Principal',
    time: 20,
    servings: 2,
    ingredients: ['2 postas de salmão', '1 maço de aspargos frescos', 'Azeite de oliva', 'Limão siciliano', 'Sal e pimenta'],
    instructions: [
      'Tempere o salmão e os aspargos com sal, pimenta, azeite e suco de limão.',
      'Grelhe o salmão por 5-7 minutos de cada lado.',
      'Grelhe os aspargos até ficarem macios e com marcas de grelha.',
      'Sirva o salmão com os aspargos ao lado.'
    ],
    image: 'fish.jpg'
  },
  {
    id: 5,
    name: 'Smoothie Verde Detox',
    category: 'Bebidas',
    time: 5,
    servings: 1,
    ingredients: ['1 folha de couve', '1/2 maçã verde', 'Suco de 1 limão', '1 rodela de gengibre', '200ml de água de coco'],
    instructions: [
      'Lave bem todos os ingredientes.',
      'Bata tudo no liquidificador até obter uma mistura homogênea.',
      'Sirva imediatamente, sem coar.'
    ],
    image: 'smoothie.jpg'
  },
  {
    id: 6,
    name: 'Aveia Adormecida com Frutas',
    category: 'Café da Manhã',
    time: 5,
    servings: 1,
    ingredients: ['1/2 xícara de aveia em flocos', '1/2 xícara de leite de amêndoas', '1 colher de sopa de sementes de chia', 'Frutas vermelhas a gosto', 'Mel ou agave a gosto'],
    instructions: [
      'Em um pote de vidro, misture a aveia, o leite e a chia.',
      'Tampe e deixe na geladeira durante a noite.',
      'Na manhã seguinte, adicione as frutas vermelhas e adoce a gosto antes de servir.'
    ],
    image: 'oats.jpg'
  },
  {
    id: 7,
    name: 'Tabule de Quinoa',
    category: 'Saladas',
    time: 20,
    servings: 4,
    ingredients: ['1 xícara de quinoa cozida', '2 tomates picados', '1 pepino picado', '1/2 xícara de salsa picada', '1/4 xícara de hortelã picada', 'Suco de 2 limões', 'Azeite a gosto'],
    instructions: [
        'Em uma tigela grande, combine a quinoa cozida, tomate, pepino, salsa e hortelã.',
        'Tempere com suco de limão, azeite, sal e pimenta.',
        'Misture bem e sirva frio.'
    ],
    image: 'quinoa.jpg'
  },
  {
    id: 8,
    name: 'Sopa de Lentilha',
    category: 'Sopas',
    time: 50,
    servings: 6,
    ingredients: ['1 xícara de lentilha', '1 cenoura picada', '1 talo de aipo picado', '1 cebola picada', '2 dentes de alho', '1.5 litro de caldo de legumes'],
    instructions: [
        'Lave a lentilha em água corrente.',
        'Em uma panela grande, refogue a cebola, cenoura, aipo e alho.',
        'Adicione a lentilha e o caldo de legumes. Deixe ferver.',
        'Reduza o fogo e cozinhe por cerca de 40 minutos, ou até a lentilha ficar macia.'
    ],
    image: 'lentil.jpg'
  }
];
