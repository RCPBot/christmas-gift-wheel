/* Each entry: c = category, en / fr = text.
   [a|b]  : a is used with exactly three players, b with any other number. [a|b|c] : c is used with more than eight.
   {pet}  : pet name, {y} this Christmas year, {y1} next year.
   k      : special rule. t = countdown seconds. o = affects how the gift is opened.
   tw     : two entries with the same value are the same challenge; doing one retires both.
   a      : [en, fr] award title handed out at the end of the game. */
var CHALLENGES = [
  // Funny
  { c: 'funny', en: 'Impersonate another player until everyone guesses who it is.', fr: 'Imite un autre participant jusqu’à ce qu’on le reconnaisse.' },
  { c: 'funny', o: 1, en: 'Open your gift as if you were receiving an Oscar.', fr: 'Ouvre ton cadeau comme si tu recevais un Oscar.' },
  { c: 'funny', t: 15, en: 'Dance without music for 15 seconds.', fr: 'Danse sans musique pendant 15 secondes.' },
  { c: 'funny', pet: 1, en: 'Imitate {pet} begging for food.', fr: 'Imite {pet} lorsqu’il réclame à manger.' },
  { c: 'funny', en: 'Advertise your unopened gift as if it were a luxury product.', fr: 'Vends ton cadeau comme dans une publicité de luxe, avant de l’ouvrir.' },
  { c: 'funny', en: 'Sing a Christmas song in an overly dramatic way.', fr: 'Chante une chanson de Noël de façon dramatique.' },
  { c: 'funny', en: 'Walk the runway with your gift.', fr: 'Fais un défilé de mode avec ton cadeau.' },
  { c: 'funny', t: 30, en: 'Make [the other two players|another player] laugh in less than 30 seconds.', fr: 'Fais rire [les deux autres|un autre participant] en moins de 30 secondes.' },
  { c: 'funny', en: 'Invent a ridiculous excuse for being late to Christmas dinner.', fr: 'Invente une excuse absurde pour expliquer ton retard au réveillon.' },
  { c: 'funny', en: 'Make a romantic declaration of love to your wrapped gift.', fr: 'Fais une déclaration d’amour à ton cadeau encore emballé.' },
  { c: 'funny', k: 'robot', en: 'Speak like a robot until the next gift is opened.', fr: 'Parle comme un robot jusqu’à l’ouverture du prochain cadeau.' },
  { c: 'funny', o: 1, en: 'Act like an overly excited child opening Christmas presents.', fr: 'Reproduis la réaction d’un enfant découvrant ses cadeaux de Noël.' },

  // Personal questions
  { c: 'question', en: 'What is your favorite memory of {y}?', fr: 'Quel est ton plus beau souvenir de {y} ?' },
  { c: 'question', en: 'What are you most proud of this year?', fr: 'Quelle est ta plus grande fierté cette année ?' },
  { c: 'question', en: 'What habit of the other players makes you laugh?', fr: 'Quelle habitude des autres te fait rire ?' },
  { c: 'question', en: 'What would your dream gift be if money didn’t exist?', fr: 'Quel serait ton cadeau idéal si l’argent n’existait pas ?' },
  { c: 'question', en: 'What is the most ridiculous thing you’ve ever bought?', fr: 'Quelle est la chose la plus ridicule que tu aies achetée ?' },
  { c: 'question', en: 'If you could relive one day from this year, which one would it be?', fr: 'Si tu pouvais revivre une journée de cette année, laquelle choisirais-tu ?' },
  { c: 'question', en: 'What career would you have chosen in another life?', fr: 'Quel métier aurais-tu aimé exercer dans une autre vie ?' },
  { c: 'question', en: 'What is your favorite Christmas memory?', fr: 'Quel est ton souvenir de Noël préféré ?' },
  { c: 'question', en: 'What is your guilty pleasure?', fr: 'Quel est ton plaisir coupable ?' },
  { c: 'question', en: 'Which celebrity would you invite to our next Christmas celebration?', fr: 'Quelle célébrité inviterais-tu à notre prochain Noël ?' },
  { c: 'question', en: 'What were you afraid of as a child?', fr: 'Qu’est-ce qui te faisait peur quand tu étais enfant ?' },
  { c: 'question', en: 'What is the most spontaneous decision you’ve ever made?', fr: 'Quelle est la décision la plus spontanée que tu aies prise ?' },

  // Heartwarming
  { c: 'heart', en: 'Give [each of the other two|each of the other|three of the other] players a genuine compliment.', fr: 'Fais un compliment sincère à [chacun des deux|chacun des|trois des] autres participants.' },
  { c: 'heart', en: 'Share your earliest memory with one of the players.', fr: 'Raconte ton premier souvenir avec l’un des participants.' },
  { c: 'heart', en: 'Say what you admire most about each person.', fr: 'Dis ce que tu admires le plus chez chacun.' },
  { c: 'heart', en: 'Thank someone for something specific.', fr: 'Remercie quelqu’un pour quelque chose de précis.' },
  { c: 'heart', en: 'Describe our family in three words.', fr: 'Décris notre famille en trois mots.' },
  { c: 'heart', en: 'Share a moment when you felt especially loved.', fr: 'Raconte un moment où tu t’es senti particulièrement aimé.' },
  { c: 'heart', en: 'Say what you hope will never change between us.', fr: 'Dis ce que tu aimerais ne jamais voir changer entre nous.' },
  { c: 'heart', en: 'Share a memory you never want to forget.', fr: 'Partage un souvenir que tu n’aimerais jamais oublier.' },
  { c: 'heart', en: 'Make a toast to the other [two |]players.', fr: 'Fais un toast en l’honneur des [deux |]autres.' },
  { c: 'heart', en: 'Explain what Christmas means to you today.', fr: 'Dis ce que représente Noël pour toi aujourd’hui.' },

  // Who is most likely to
  { c: 'likely', a: ['Most stubborn', 'Tête de mule'], en: 'Who is the most stubborn?', fr: 'Qui est le plus têtu ?' },
  { c: 'likely', a: ['Biggest spender', 'Panier percé'], en: 'Who spends money the most easily?', fr: 'Qui dépense le plus facilement son argent ?' },
  { c: 'likely', a: ['Island survivor', 'Survie sur l’île'], en: 'Who would survive the longest on a desert island?', fr: 'Qui survivrait le mieux sur une île déserte ?' },
  { c: 'likely', a: ['Most dramatic', 'Prix du drame'], en: 'Who is the most dramatic?', fr: 'Qui est le plus dramatique ?' },
  { c: 'likely', a: ['Most impatient', 'Prix de l’impatience'], en: 'Who is the most impatient?', fr: 'Qui est le plus impatient ?' },
  { c: 'likely', a: ['Future celebrity', 'Future célébrité'], en: 'Who is most likely to become famous?', fr: 'Qui serait le plus susceptible de devenir célèbre ?' },
  { c: 'likely', a: ['Last one ready', 'Jamais à l’heure'], en: 'Who takes the longest to get ready?', fr: 'Qui prend le plus de temps pour se préparer ?' },
  { c: 'likely', a: ['Spoils the pets', 'Gâte trop les animaux'], pet: 1, en: 'Who spoils {pets} the most?', fr: 'Qui gâterait le plus {pets} ?' },
  { c: 'likely', a: ['Sorest loser', 'Pire perdant'], en: 'Who is the biggest sore loser?', fr: 'Qui est le plus mauvais perdant ?' },
  { c: 'likely', a: ['Best detective', 'Fin limier'], en: 'Who would make the best detective?', fr: 'Qui serait le meilleur détective ?' },
  { c: 'likely', a: ['Champion sleeper', 'Marmotte en chef'], en: 'Who could sleep all day?', fr: 'Qui pourrait dormir toute une journée ?' },
  { c: 'likely', a: ['Movie crier', 'Larme facile'], en: 'Who is most likely to cry while watching a movie?', fr: 'Qui est le plus susceptible de pleurer devant un film ?' },

  // New year
  { c: 'newyear', en: 'Announce a serious New Year’s resolution.', fr: 'Annonce une résolution sérieuse pour {y1}.' },
  { c: 'newyear', en: 'Invent a completely ridiculous New Year’s resolution.', fr: 'Invente une résolution complètement absurde.' },
  { c: 'newyear', en: 'Choose a new activity for all [three |]of us to do together.', fr: 'Choisis une nouvelle activité à faire tous [les trois|ensemble].' },
  { c: 'newyear', en: 'Make a funny prediction for each player.', fr: 'Fais une prédiction drôle pour chaque participant.' },
  { c: 'newyear', en: 'Give [each of the other two|each of the other|three of the other] players a positive New Year’s resolution.', fr: 'Donne une résolution bienveillante à [chacun des deux|chacun des|trois des] autres.' },
  { c: 'newyear', en: 'Describe your ideal life in December {y1}.', fr: 'Décris ta vie idéale en décembre {y1}.' },
  { c: 'newyear', en: 'Choose a destination for our next vacation together.', fr: 'Choisis une destination pour nos prochaines vacances ensemble.' },
  { c: 'newyear', en: 'Imagine where we will celebrate Christmas in five years.', fr: 'Imagine où nous passerons Noël dans cinq ans.' },
  { c: 'newyear', en: 'Name a bad habit you would like to break.', fr: 'Cite une mauvaise habitude que tu aimerais abandonner.' },
  { c: 'newyear', en: 'Choose a tradition we should start doing every Christmas.', fr: 'Choisis une tradition que nous devrions instaurer chaque Noël.' },
  { c: 'newyear', en: 'Give the next chapter of your life a title.', fr: 'Donne un titre au prochain chapitre de ta vie.' },
  { c: 'newyear', en: 'Imagine the speech you will give next Christmas.', fr: 'Imagine le discours que tu prononceras au prochain Noël.' },

  // Group
  { c: 'group', en: 'Recreate a movie poster together.', fr: 'Recréez ensemble une affiche de film.' },
  { c: 'group', en: 'Take the most ridiculous family photo possible.', fr: 'Prenez la photo de famille la plus ridicule possible.' },
  { c: 'group', en: 'Have a funny face competition.', fr: 'Organisez un concours de grimaces.' },
  { c: 'group', en: 'Everyone tells two truths and one lie. The others guess which one is false.', fr: 'Chacun doit dire deux vérités et un mensonge. Les autres doivent deviner.' },
  { c: 'group', en: 'Create a song about our family together.', fr: 'Inventez ensemble une chanson sur votre famille.' },
  { c: 'group', en: 'Act out a dramatic movie scene in slow motion.', fr: 'Faites une scène de film au ralenti.' },
  { c: 'group', k: 'rps', en: 'Play rock-paper-scissors to decide who goes next.', fr: 'Jouez à pierre-feuille-ciseaux pour désigner le prochain participant.' },
  { c: 'group', en: 'Everyone imitates an animal chosen by the other players.', fr: 'Chacun doit imiter un animal choisi par les autres.' },
  { c: 'group', en: 'Invent a band name for the [three|whole group] of us.', fr: 'Inventez un nom de groupe de musique pour vous [trois|tous].' },
  { c: 'group', en: 'Take a Christmas family photo as if we were royalty.', fr: 'Faites une photo de Noël digne d’un portrait royal.' },

  // Surprise
  { c: 'surprise', k: 'free', en: 'Open your gift immediately, no challenge needed.', fr: 'Ouverture immédiate, sans défi.' },
  { c: 'surprise', en: 'Guess what your gift is before opening it.', fr: 'Devine ton cadeau avant de l’ouvrir.' },
  { c: 'surprise', o: 1, tw: 'eyes', en: 'Open your gift with your eyes closed.', fr: 'Ouvre ton cadeau les yeux fermés.' },
  { c: 'surprise', o: 1, tw: 'hand', en: 'Open your gift using only one hand.', fr: 'Ouvre ton cadeau avec une seule main.' },
  { c: 'surprise', o: 1, en: 'Choose someone else to unwrap your gift.', fr: 'Choisis quelqu’un pour déballer ton cadeau.' },
  { c: 'surprise', en: 'Let the other [two |]players invent your challenge.', fr: 'Les [deux |]autres participants inventent ton défi.' },
  { c: 'surprise', k: 'twice', en: 'Spin the wheel twice and choose your favorite challenge.', fr: 'Fais tourner la roulette deux fois et choisis ton défi préféré.' },
  { c: 'surprise', k: 'partner', en: 'Choose someone to complete a challenge with you.', fr: 'Choisis quelqu’un qui devra relever un défi avec toi.' },
  { c: 'surprise', k: 'pass', en: 'You win an extra free pass.', fr: 'Gagne un joker supplémentaire.' },
  { c: 'surprise', k: 'next', en: 'You choose the next gift from under the Christmas tree.', fr: 'Choisis le prochain cadeau sous le sapin.' },
  { c: 'surprise', k: 'swap', en: 'Swap your challenge with another willing player.', fr: 'Échange ton défi avec un autre participant volontaire.' },
  { c: 'surprise', o: 1, en: 'Everyone must compliment you before you open your present.', fr: 'Tout le monde doit complimenter le destinataire du cadeau avant son ouverture.' },

  // Gifts: silly unwrapping
  { c: 'unwrap', o: 1, tw: 'hand', en: 'Open your gift with just one hand.', fr: 'Ouvre ton cadeau avec une seule main.' },
  { c: 'unwrap', o: 1, en: 'Open your gift wearing oven mitts.', fr: 'Ouvre ton cadeau avec des gants de cuisine.' },
  { c: 'unwrap', o: 1, tw: 'eyes', en: 'Open your gift with your eyes shut.', fr: 'Ouvre ton cadeau les yeux fermés.' },
  { c: 'unwrap', o: 1, en: 'Open your gift using only your thumbs and index fingers.', fr: 'Ouvre ton cadeau uniquement avec tes pouces et tes index.' },
  { c: 'unwrap', o: 1, en: 'Open your gift with your non-dominant hand.', fr: 'Ouvre ton cadeau avec ta main non dominante.' },
  { c: 'unwrap', o: 1, en: 'Open your gift in slow motion, like in a movie.', fr: 'Ouvre ton cadeau au ralenti, comme dans un film.' },
  { c: 'unwrap', o: 1, en: 'Open your gift without talking or laughing.', fr: 'Ouvre ton cadeau sans parler ni rire.' },
  { c: 'unwrap', o: 1, en: 'Open your gift while someone tells you jokes.', fr: 'Ouvre ton cadeau pendant que quelqu’un te raconte des blagues.' },
  { c: 'unwrap', o: 1, en: 'Open your gift while singing.', fr: 'Ouvre ton cadeau en chantant.' },
  { c: 'unwrap', o: 1, en: 'Open your gift with a partner, each using only one hand.', fr: 'Ouvre ton cadeau avec l’aide d’un partenaire, chacun utilisant une seule main.' },
  { c: 'unwrap', o: 1, en: 'Open your gift with your elbows glued to your sides.', fr: 'Ouvre ton cadeau en gardant les coudes collés au corps.' },
  { c: 'unwrap', o: 1, en: 'Open your gift while impersonating a famous character.', fr: 'Ouvre ton cadeau en imitant un personnage célèbre.' },

  // Gifts: go and get it
  { c: 'fetch', en: 'Go and get a gift, waddling like a penguin.', fr: 'Va chercher un cadeau en marchant comme un pingouin.' },
  { c: 'fetch', en: 'Go and get a gift while dancing.', fr: 'Va chercher un cadeau en dansant.' },
  { c: 'fetch', pet: 1, en: 'Go and get a gift while imitating {pet}.', fr: 'Va chercher un cadeau en imitant {pet}.' },
  { c: 'fetch', en: 'Go and get a gift as if you were on the red carpet.', fr: 'Va chercher un cadeau comme si tu défilais sur un tapis rouge.' },
  { c: 'fetch', en: 'Go and get a gift like a secret agent.', fr: 'Va chercher un cadeau en imitant un agent secret.' },
  { c: 'fetch', en: 'Go and get a gift as if you were an astronaut on the Moon.', fr: 'Va chercher un cadeau comme si tu étais un astronaute sur la Lune.' },
  { c: 'fetch', en: 'Go and get a gift, walking in slow motion.', fr: 'Va chercher un cadeau en marchant au ralenti.' },
  { c: 'fetch', en: 'Go and get a gift, playing the part of Santa Claus.', fr: 'Va chercher un cadeau en jouant le rôle du Père Noël.' },
  { c: 'fetch', k: 'size', en: 'Go and get the smallest gift under the tree.', fr: 'Va chercher le plus petit cadeau sous le sapin.' },
  { c: 'fetch', k: 'size', en: 'Go and get the biggest gift under the tree.', fr: 'Va chercher le plus gros cadeau sous le sapin.' },

  // Gifts: guess what it is
  { c: 'guess', en: 'Guess what’s inside your gift just by touching it.', fr: 'Devine le contenu du cadeau uniquement en le touchant.' },
  { c: 'guess', en: 'Estimate the price of your gift before opening it.', fr: 'Estime le prix de ton cadeau avant de l’ouvrir.' },
  { c: 'guess', en: 'Guess what’s inside by asking the giver three questions.', fr: 'Devine le contenu en posant trois questions à la personne qui l’offre.' },
  { c: 'guess', en: 'The person giving the gift must mime what’s inside.', fr: 'Celui qui offre le cadeau doit mimer son contenu.' },
  { c: 'guess', en: 'The person giving the gift must describe what’s inside in three words.', fr: 'Celui qui offre le cadeau doit décrire son contenu avec trois mots.' },
  { c: 'guess', en: 'Invent three completely absurd things it could be before opening it.', fr: 'Invente trois contenus complètement absurdes avant de l’ouvrir.' },
  { c: 'guess', en: '[All three players|All the players] must predict what’s inside the gift.', fr: '[Les trois|Tous les] participants doivent prédire le contenu du cadeau.' },
  { c: 'guess', en: 'Guess why this person chose this gift for you.', fr: 'Devine pourquoi cette personne a choisi ce cadeau pour toi.' },

  // Gifts: interactions and twists
  { c: 'twist', en: 'Someone hides your gift in the room. You have to find it.', fr: 'Quelqu’un cache ton cadeau dans la pièce. Tu dois le retrouver.' },
  { c: 'twist', en: 'Find your gift using “hot” and “cold” clues.', fr: 'Retrouve ton cadeau grâce aux indications «\u00a0chaud\u00a0» et «\u00a0froid\u00a0».' },
  { c: 'twist', k: 'coin', en: 'Choose two gifts and flip a coin to decide which one is opened first.', fr: 'Choisis deux cadeaux et décide à pile ou face lequel sera ouvert en premier.' },
  { c: 'twist', en: 'Give a thank-you speech before you even know what your gift is.', fr: 'Fais un discours de remerciement avant même de connaître ton cadeau.' },
  { c: 'twist', en: 'Present your gift like a TV shopping product.', fr: 'Présente ton cadeau comme un produit de téléachat.' },
  { c: 'twist', en: 'Pretend to negotiate the purchase of your own gift.', fr: 'Négocie fictivement l’achat de ton propre cadeau.' },
  { c: 'twist', o: 1, en: 'Pretend to be terribly disappointed, then reveal your real reaction.', fr: 'Fais semblant d’être terriblement déçu, puis révèle ta véritable réaction.' },
  { c: 'twist', o: 1, en: 'Choose someone to commentate your unwrapping like a sports reporter.', fr: 'Choisis quelqu’un pour commenter ton déballage comme un journaliste sportif.' },
  { c: 'twist', o: 1, en: 'The other [two |]players must distract you while you unwrap your gift.', fr: 'Les [deux |]autres participants doivent détourner ton attention pendant le déballage.' },
  { c: 'twist', o: 1, en: 'Recreate a Christmas commercial with the gift you just received.', fr: 'Recrée une scène publicitaire de Noël avec le cadeau que tu viens de recevoir.' }
];
