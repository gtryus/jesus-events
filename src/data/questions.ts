export interface EventQuestions {
  /** Look closely at a concrete detail in the passage. */
  observe: string;
  /** Work out what that detail means. */
  interpret: string;
  /** Decide how to respond. */
  apply: string;
}

/** Guided questions by event number. Edit the wording here; saved answers are not affected. */
export const questions: Record<number, EventQuestions> = {
  // Baptism
  1: {
    observe:
      "What is seen and what is heard as Jesus comes up from the water? Which details appear in more than one Gospel?",
    interpret:
      "Jesus has not yet preached a sermon or done a miracle in these accounts. What does the Father's declaration tell you about who Jesus is and why He is loved?",
    apply:
      "Where are you trying to earn approval from God or others? How could the Father's delight in His Son reshape that this week?",
  },
  // Temptation
  2: {
    observe:
      "List the three temptations in Matthew or Luke. What does the devil offer each time, and how does Jesus begin each answer?",
    interpret:
      "What is the devil trying to get Jesus to doubt, or to take by a shortcut? What do His answers show about His trust in the Father?",
    apply:
      "Which temptation do you face most often? Choose one verse that answers it, and decide when you will memorize it.",
  },
  // First Miracle: Turning Water to Wine
  3: {
    observe:
      "What does Mary say to Jesus and then to the servants? Notice who knows where the wine came from and who does not.",
    interpret:
      "John calls this a sign that revealed Jesus' glory. What do the amount, the quality and the quiet way He did it reveal about Him?",
    apply:
      "What need could you simply bring to Jesus, as Mary did? What has He already told you to do that you have not yet done?",
  },
  // First Cleansing of the Temple
  4: {
    observe:
      "What does Jesus find in the temple courts, and what exactly does He do about it? What Scripture do the disciples remember?",
    interpret:
      "When asked for a sign, Jesus speaks of a temple being raised in three days. What is He claiming about Himself and about where people meet God?",
    apply:
      "What has crowded out worship or prayer in your life? What one thing will you clear away this week?",
  },
  // Jesus and Nicodemus
  5: {
    observe:
      "When does Nicodemus come, and what does he already believe about Jesus? Which of Jesus' words confuse him?",
    interpret:
      "Why would a respected religious teacher need to be born again? How does the bronze serpent Moses lifted up help explain what Jesus came to do?",
    apply:
      "Are you relying on knowledge, reputation or effort to be right with God? Put into your own words what it means for you to trust the Son.",
  },
  // Jesus and the Woman at the Well
  6: {
    observe:
      "Trace what the woman calls Jesus as the conversation goes on. What does she leave behind, and what does she tell the town?",
    interpret:
      "Jesus crosses several social barriers and already knows her story. What does this show about the living water He offers and whom He offers it to?",
    apply:
      "Where do you go to satisfy a thirst only Jesus can meet? Who could you invite to come and see Him?",
  },
  // Early Encounters with the Disciples
  7: {
    observe:
      "Compare Peter by the boats with Levi at his tax booth. What does each say or do, and what does each leave? What does Jesus do before choosing the twelve?",
    interpret:
      "Peter feels unworthy and Levi is despised, yet Jesus calls both. What does that say about the kind of people He wants and what He came to do?",
    apply:
      "What makes you feel unqualified to follow or serve Jesus? What would leaving your nets look like in one decision this week?",
  },
  // Preaching and Rejection at Nazareth
  8: {
    observe:
      "Who are the people named in the Isaiah reading Jesus chooses? How does the mood of the crowd change, and right after which stories?",
    interpret:
      "Why does the mention of a widow in Zarephath and Naaman the Syrian make His hometown so angry? What do these stories say about God's grace?",
    apply:
      "Is there a person or group you would find it hard to see God bless? Pray for them by name and choose one kind act.",
  },
  // Healing of the Leper
  9: {
    observe:
      "What is the man sure of about Jesus, and what is he unsure of? What does Jesus do before he is healed?",
    interpret:
      "Lepers were kept apart and considered unclean. What does Jesus' touch, along with His words, reveal about His heart and His power?",
    apply:
      "What have you kept hidden from Jesus because you feel unclean? Who near you is left out and needs your presence?",
  },
  // Healing of the Paralytic
  10: {
    observe:
      "What obstacle do the friends face, and how do they get past it? What does Jesus say to the man before He heals him?",
    interpret:
      "Why does Jesus link forgiving sins with making the man walk? What does this show about who He is and about the man's deepest need?",
    apply:
      "Who could you help bring to Jesus this week, and what obstacle will you need to get past?",
  },
  // Lord of the Sabbath
  11: {
    observe:
      "What do the Pharisees object to in each of the two Sabbath scenes? What question does Jesus ask before He heals the man's hand?",
    interpret:
      "What does Jesus claim by calling Himself Lord of the Sabbath? What does He show the day is meant for?",
    apply:
      "Where might keeping a rule or routine be stopping you from doing good? How will you make room this week for both rest and mercy?",
  },
  // Centurion's Servant Healed
  12: {
    observe:
      "Compare what the Jewish elders say about the centurion's worth with what he says about himself. What amazes Jesus?",
    interpret:
      "How does the centurion's experience of giving and taking orders help him understand Jesus' authority? What makes this faith so remarkable?",
    apply:
      "What situation do you need to trust to Jesus' word alone, without seeing how He will act? Tell Him so in a short prayer.",
  },
  // Raising of the Widow's Son
  13: {
    observe:
      "What details show how much this woman has lost? Does anyone ask Jesus for help? Notice what He sees, feels, says and touches.",
    interpret:
      "What do you learn about Jesus from the way His compassion comes before any request or expression of faith?",
    apply:
      "Who around you is grieving or alone? What can you do this week to move toward them instead of passing by?",
  },
  // Simon, do you see this woman?
  14: {
    observe:
      "List what the woman does for Jesus beside what Simon did not do. What does Simon say only to himself?",
    interpret:
      "How does the story of the two debtors explain the difference between them? What has Simon failed to see about himself?",
    apply:
      "Does your love for Jesus look more like Simon's or the woman's right now? Name something you have been forgiven, and choose a way to show your thanks.",
  },
  // Warning to Cities and Come to Me
  15: {
    observe:
      "What had the cities seen, and what did they fail to do? What does Jesus tell the weary to do, and what does He promise them?",
    interpret:
      "How do the stern warning and the gentle invitation fit together? What does Jesus say about His own heart, and why does that make His yoke different?",
    apply:
      "What burden are you carrying today? Describe what it would look like to come to Jesus with it and learn from Him.",
  },
  // Calming of the Sea
  16: {
    observe:
      "Whose idea was it to cross the lake? What is Jesus doing when the storm comes, and what do the disciples say to Him?",
    interpret:
      "The disciples are afraid during the storm and again after it is calm. What changes in their fear, and what does their final question tell you about Jesus?",
    apply:
      "What storm makes you wonder whether Jesus notices? How would you answer today if He asked where your faith is?",
  },
  // Demoniac Healed
  17: {
    observe:
      "Describe the man before and after he meets Jesus. What do the local people ask of Jesus, and what does the healed man ask?",
    interpret:
      "Why might the people be more frightened by the man's healing than by his former condition? Why does Jesus send him home instead of taking him along?",
    apply:
      "What has God done for you that people at home need to hear? Choose one person and tell them this week.",
  },
  // Woman with Issue of Blood and Jairus' Daughter
  18: {
    observe:
      "Compare Jairus and the woman: their standing and how each approaches Jesus. What does Luke count as twelve years for each story? What interrupts Jairus' request?",
    interpret:
      "Why might Jesus stop to bring the woman into the open and call her daughter? What does the delay teach Jairus about trusting Him?",
    apply:
      "Where does Jesus seem to be delaying in your life? How will you act on His call to believe instead of being afraid?",
  },
  // Sending of the 12 and the 70
  19: {
    observe:
      "What are the messengers told to do, and what are they told not to take? What does Jesus say is a better reason for joy than their success?",
    interpret:
      "What does traveling with so little teach them about whom to depend on? Why does Jesus point their joy to belonging to God, not to results?",
    apply:
      "Jesus said to ask the Lord of the harvest for workers. Pray that now. Where might He be sending you, and what are you relying on instead of Him?",
  },
  // Feeding of 5000
  20: {
    observe:
      "What do the disciples suggest, and what does Jesus tell them to do instead? Note what they have at the start and what is left over.",
    interpret:
      "Jesus could have fed the crowd without help. Why might He have the disciples bring what little they have and hand out the food?",
    apply:
      "What small thing do you have that seems too little to matter? Offer it to Jesus, and name one person you could serve with it.",
  },
  // Walking on the Water
  21: {
    observe:
      "What was Jesus doing before He came to the boat? What does Peter ask for, when does he begin to sink, and how quickly does Jesus respond?",
    interpret:
      "How does this event move the disciples from terror to worship? What do they now understand about Jesus?",
    apply:
      "Which wind has your attention right now? What would help you keep your eyes on Jesus? Turn Peter's short cry for help into your own prayer.",
  },
  // Syrophoenician woman's daughter
  22: {
    observe:
      "How many times does the woman speak or appeal to Jesus, and what does she call Him? What difficulties does she meet along the way?",
    interpret:
      "She accepts that she has no claim, yet is certain there is enough for her. What does her answer show about faith, and about how far God's mercy reaches?",
    apply:
      "What request have you nearly stopped bringing to God? Write it down and pray for it each day this week.",
  },
  // Feeding of 4000
  23: {
    observe:
      "How long has the crowd been with Jesus, and what does He say He feels? What do the disciples ask, even after the earlier feeding of the 5000?",
    interpret:
      "Why are the disciples so slow to expect Jesus to provide again? What does His repeated care show about His patience as well as His power?",
    apply:
      "Recall a time God provided for you. How should that memory change the way you face a need today?",
  },
  // Caesarea Philippi and Peter's Declaration
  24: {
    observe:
      "What different answers are given about who Jesus is? What does Jesus say must happen to Him right after Peter's answer?",
    interpret:
      "Why does Jesus connect being the Messiah with suffering, and then with His followers taking up a cross every day?",
    apply:
      "How would you answer Jesus' question about who He is? What would denying yourself mean in one real choice today?",
  },
  // Transfiguration
  25: {
    observe:
      "What changes about Jesus, and who appears with Him? According to Luke, what do they talk about? What does the voice tell the disciples to do?",
    interpret:
      "Peter wants to build shelters for all three. How do the voice from the cloud and the way the scene ends set Jesus apart from Moses and Elijah?",
    apply:
      "Where do you need to listen to Jesus more than to other voices? Set a time and place this week to be quiet with His words.",
  },
  // Demoniac Healed: "Your disciples could not do it"
  26: {
    observe:
      "How does the father describe his son's suffering? What do the disciples ask Jesus in private, and what does He answer?",
    interpret:
      "Jesus says faith as small as a mustard seed is enough. What does that suggest about whether faith depends on its size or on the One it rests in?",
    apply:
      "Where have you tried and failed in your own strength? Take that failure to Jesus honestly, as the disciples did, and ask for His help.",
  },
  // Feast of Tabernacles and Light of the World
  27: {
    observe:
      "List several opinions people hold about Jesus in these chapters. What does He invite the thirsty to do, and what does He promise those who follow the light?",
    interpret:
      "What is Jesus claiming when He offers living water, calls Himself the light, and says that He existed before Abraham? Why do people respond so differently?",
    apply:
      "What part of your life would you rather keep out of the light? What step of following Jesus there will you take?",
  },
  // Healing of the Man Born Blind
  28: {
    observe:
      "Follow what the healed man says about Jesus each time he is asked. How do his neighbors, parents and the Pharisees respond?",
    interpret:
      "The man sees more and more while the experts see less and less. What does Jesus teach about blindness, and about the assumption that suffering is always caused by someone's sin?",
    apply:
      "What can you say, simply and honestly, about the difference Jesus has made in you? Who might need to hear it?",
  },
  // Disciples debate greatness
  29: {
    observe:
      "Whom does Jesus place beside Him? What do John and James then want to do about the outsider and the Samaritan village?",
    interpret:
      "What links the disciples' concern for rank with their quickness to exclude and to punish? How does Jesus redefine greatness?",
    apply:
      "Whom do you tend to overlook, compete with or write off? Choose one way to welcome that person this week.",
  },
  // Mary and Martha
  30: {
    observe:
      "Where is Mary and what is she doing? What words describe Martha's state, and what does she ask Jesus to do?",
    interpret:
      "Jesus does not call Martha's work wrong. What is He gently pointing out about her worry, and why is Mary's choice the better one?",
    apply:
      "What good task most often keeps you from sitting with Jesus? What will you set aside, and when, to listen to Him?",
  },
  // Woman Healed on the Sabbath Day
  31: {
    observe:
      "How long has the woman been bent over? Who takes the first step toward healing? Compare her response with the synagogue leader's.",
    interpret:
      "Jesus compares untying an animal with setting this woman free, and calls her a daughter of Abraham. What does this say about her worth and God's purpose for the Sabbath?",
    apply:
      "What has weighed you or someone you know down for years? Bring it to Jesus, and praise Him for one freedom He has already given.",
  },
  // Healing on Sabbath of the Man with Dropsy
  32: {
    observe:
      "Where does this take place, and what are the guests doing as Jesus arrives? How do they respond to each of His two questions?",
    interpret:
      "What does their silence reveal? How does Jesus' example of a child or an ox in a well expose the gap between their rules and their actions?",
    apply:
      "When have you stayed silent although you knew what was right? What act of mercy can you do now instead of putting it off?",
  },
  // Raising of Lazarus
  33: {
    observe:
      "What does Jesus do when He hears that Lazarus is sick? What do both Martha and Mary say to Him, and how does He respond to each sister?",
    interpret:
      "Jesus knows what He is about to do, yet He weeps. What do His tears and His claim to be the resurrection and the life show you about Him?",
    apply:
      "Where are you saying to Jesus, if only You had been here? Answer the question He asks Martha: do you believe this?",
  },
  // Ten Lepers
  34: {
    observe:
      "When are the ten healed: before they set out or as they go? How many return, and what does the text point out about who he is?",
    interpret:
      "All ten receive healing. What does the one who turns back receive or understand that the others miss?",
    apply:
      "What gift from God have you accepted without turning back to thank Him? Write down three things and thank Him aloud.",
  },
  // Let the Children Come to Me
  35: {
    observe:
      "What are people hoping Jesus will do for the little ones, and how do the disciples react? What two things does Jesus then tell the disciples?",
    interpret:
      "What could small children offer to earn a place in God's kingdom? What does it mean to receive it as a child would?",
    apply:
      "Where do you try to impress God instead of simply receiving from Him? How can you help a child or a new believer come to Jesus?",
  },
  // The Rich Young Ruler
  36: {
    observe:
      "What does the ruler ask, and how does he describe his own record? What does Jesus say he still lacks, and what feeling does he show?",
    interpret:
      "Why does Jesus put His finger on this man's wealth? What does He mean by saying that what is impossible for people is possible for God?",
    apply:
      "What would be hardest to give up if Jesus asked you for it? Talk with Him about it, and take one step of open-handedness this week.",
  },
  // Blind men healed near Jericho
  37: {
    observe:
      "What do the blind men call Jesus, and how does the crowd treat them? What question does Jesus ask? Note how the three accounts differ and agree.",
    interpret:
      "Why might Jesus ask what they want when the need seems obvious? What do they see about Jesus even before they can see?",
    apply:
      "If Jesus asked what you want Him to do for you, what would you say? How will you follow Him whatever His answer?",
  },
  // Zacchaeus
  38: {
    observe:
      "What does Zacchaeus do in order to see Jesus? Who speaks first, and what does the crowd say? What does Zacchaeus offer to do?",
    interpret:
      "Does the change in Zacchaeus come before or after Jesus welcomes him? What does the order teach about grace and repentance?",
    apply:
      "Is there a wrong you need to put right? Decide whom you will contact and what you will offer to make it good.",
  },
  // Mary's Anointing of Jesus
  39: {
    observe:
      "What does the gift cost, and what does the smell do to the house in John's account? Who objects, and what reasons are given?",
    interpret:
      "How does Jesus connect this act with His burial? What does Mary seem to value that the others have missed?",
    apply:
      "What would it look like to give Jesus something costly and not merely convenient? Choose one gift of time, money or attention.",
  },
  // Weeping over Jerusalem and the Triumphal Entry
  40: {
    observe:
      "Contrast the sound of the crowd with what Jesus does when He sees the city. What does He say about the stones, and about peace?",
    interpret:
      "Why would Jesus weep in the middle of a celebration? What kind of king is He, and what has the city failed to recognize?",
    apply:
      "Do you praise Jesus while ignoring something He is saying to you? Pray for a person or place that does not yet know His peace.",
  },
  // Second Temple Cleansing and the Praise of the Children
  41: {
    observe:
      "Who comes to Jesus in the temple after He drives out the sellers? What are the children shouting, and how do the leaders react?",
    interpret:
      "What does the change from buying and selling to healing and praise show about what God wants His house to be?",
    apply:
      "How can you help make your church a place of prayer and welcome? Choose one practical thing to do the next time you gather.",
  },
  // Jesus' Authority Questioned
  42: {
    observe:
      "List the questions Jesus is asked in this chapter and who asks them. What reason does the text give for asking? How does He answer with questions of His own?",
    interpret:
      "What does the story of the vineyard owner's son say about Jesus' authority and the real motive for resisting it?",
    apply:
      "Is there a question you use to keep Jesus at a distance? What belongs to God in your life that you have not yet given Him?",
  },
  // The Widow's Mite
  43: {
    observe:
      "What does Jesus notice about the gifts of the rich and of the widow? How does He compare them? What do others admire about the temple?",
    interpret:
      "By what measure is the smallest gift the greatest? What does this show about how God sees people whom others overlook?",
    apply:
      "Do you give from what is left over, or in a way that takes trust? Decide on one gift this week that needs faith.",
  },
  // Woe to Scribes and Pharisees
  44: {
    observe:
      "Choose two or three of the woes. What looks good on the outside in each, and what is wrong within? What picture does Jesus use of a mother bird?",
    interpret:
      "What matters most to God according to this chapter? How does Jesus' sorrow over Jerusalem change the way you hear His harsh words?",
    apply:
      "Where is there a gap between how you appear and how you are? Confess it to God and, if it would help, to a trusted friend.",
  },
  // Olivet Discourse and Associated Parables
  45: {
    observe:
      "What commands does Jesus repeat, such as those about being misled, afraid or watchful? What does He say about who knows the day and hour?",
    interpret:
      "Jesus seems more concerned with faithful readiness than with a timetable. What does the example of the faithful servant show about waiting well?",
    apply:
      "If Jesus returned this week, what would you want to be found doing? What unfinished act of obedience will you begin?",
  },
  // Upper Room and Washing the Disciples' Feet
  46: {
    observe:
      "What does John say Jesus knew just before He took up the towel? How does Peter respond at first, and then when Jesus answers him?",
    interpret:
      "Why is it important that Jesus serves while fully aware of who He is, and washes even the feet of the one who will betray Him?",
    apply:
      "Whom would you find it hardest to serve? What humble task could you do for that person this week without drawing attention to it?",
  },
  // Upper Room and Last Supper
  47: {
    observe:
      "What does Jesus say He has longed to do? What does He say about the bread and the cup, and for whom are they given?",
    interpret:
      "This is a Passover meal, which remembers God's rescue from Egypt. What new rescue does Jesus point to, and what will it cost Him?",
    apply:
      "How will you prepare your heart the next time you share the Lord's Supper? Write a short prayer of thanks for what was given for you.",
  },
  // Upper Room Discourse and High Priestly Prayer
  48: {
    observe:
      "Find what Jesus says about remaining in Him, about the Helper He will send, and about what He asks the Father for in chapter 17.",
    interpret:
      "Jesus says these things on the night before His death. How do His promises and His prayer answer the disciples' troubled hearts?",
    apply:
      "Jesus prayed that His followers would be one. With whom do you need to seek unity? What will help you remain in Him today?",
  },
  // Gethsemane
  49: {
    observe:
      "What does Jesus tell the disciples to pray for, both before and after His own prayer? What does He ask, and how does He end His request?",
    interpret:
      "What do Jesus' anguish and surrender together show about honest prayer? Why are the disciples asleep, according to Luke?",
    apply:
      "What is your hardest honest request right now? Pray it plainly, and then pray for the Father's will above your own.",
  },
  // Betrayal and Arrest
  50: {
    observe:
      "Who has come out to arrest Jesus, and how are they equipped? Where does He say they could have found Him? How does Peter follow?",
    interpret:
      "Jesus calls this their hour, when darkness has its power. What does His calm show about who is really in control and what He has chosen to accept?",
    apply:
      "Are you following Jesus closely or at a distance at present? Name one pressure that makes you hang back, and ask Him for courage.",
  },
  // Peter's Denial
  51: {
    observe:
      "Who questions Peter each time, and what exactly does he deny? What does Jesus do when the rooster crows, and what does Peter remember?",
    interpret:
      "What do you think that look meant to Peter? How is weeping over sin different from hiding it or excusing it?",
    apply:
      "When are you tempted to keep quiet about knowing Jesus? Bring Him a past failure, and ask Him to restore you as He later restored Peter.",
  },
  // Jewish Trials
  52: {
    observe:
      "How do the guards treat Jesus? What does the council ask Him in the morning, and what does He say about the Son of Man?",
    interpret:
      "The council thinks it is judging Jesus. What does His answer about sitting at God's right hand say about who the true judge is?",
    apply:
      "How do you react when you are mocked or misjudged? What would it look like to entrust one such situation to God this week?",
  },
  // Before Pilate, Herod and Scourging
  53: {
    observe:
      "Count how often Pilate says he finds no guilt in Jesus. What does Herod want from Him? Who is set free in the end, and for what crimes was he held?",
    interpret:
      "A guilty man goes free while an innocent man is condemned. How does Barabbas' release help you understand what Jesus did?",
    apply:
      "Pilate knew what was right but gave in to the crowd. Where is pressure pushing you to give in, and what will you do instead?",
  },
  // Crucifixion
  54: {
    observe:
      "Gather the words Jesus speaks from the cross in the four Gospels. To whom is each one spoken? How do the two criminals respond to Him?",
    interpret:
      "What do His words to His enemies, to a dying criminal, to His mother and to His Father reveal about why He stayed on the cross?",
    apply:
      "Which of these sayings do you most need to hear today, and why? Whom do you need to forgive because you have been forgiven?",
  },
  // Death, Burial and Resurrection
  55: {
    observe:
      "What does Joseph of Arimathea risk or give? What do the women expect to find, and what do they find? How do the apostles receive the news?",
    interpret:
      "The messengers tell the women to remember what Jesus had said. Why does the resurrection depend on more than an empty tomb, and what does it confirm about His words?",
    apply:
      "Where are you living as though Jesus were still dead? What would change this week if you acted on the news that He is alive?",
  },
  // Emmaus
  56: {
    observe:
      "What had the two travelers hoped for? What does Jesus explain on the road, and at what moment do they recognize Him?",
    interpret:
      "Why might Jesus open the Scriptures to them before letting them see who He is? How does all of Scripture prepare for His suffering and glory?",
    apply:
      "What disappointed hope do you need to talk over with Jesus? Whom could you walk beside and listen to this week?",
  },
  // Appearance to Disciples and Thomas
  57: {
    observe:
      "What are Jesus' first words to the frightened disciples? What evidence does He offer them, and later Thomas? What does Thomas say in reply?",
    interpret:
      "How does Jesus treat those who doubt? What does He say about people who will believe without seeing, and how does that include you?",
    apply:
      "What doubt could you bring honestly to Jesus? He sends His followers as the Father sent Him: to whom is He sending you?",
  },
  // "Simon, do you love me?"
  58: {
    observe:
      "What does Jesus have ready on the shore? How many times does He ask Peter about love, and what does He tell him to do after each answer?",
    interpret:
      "How does this conversation answer Peter's three denials? Why does Jesus make love for Him the basis for caring for His sheep?",
    apply:
      "How would you answer if Jesus asked whether you love Him? Whom has He given you to care for, and are you comparing your path with someone else's?",
  },
  // The Great Commission
  59: {
    observe:
      "What does Jesus claim before He gives the command, and what does He promise after it? How do the disciples respond when they see Him?",
    interpret:
      "Some doubted, yet Jesus sent them. How do His authority and His presence make it possible for ordinary people to make disciples of all nations?",
    apply:
      "Whom can you help take a next step in following Jesus? How will you pray for, give to or join in God's work among another people?",
  },
  // The Ascension
  60: {
    observe:
      "What is Jesus doing as He leaves? What do the disciples ask, what does He promise, and what do the two men in white tell them?",
    interpret:
      "Why do the disciples return with great joy when Jesus has just left them? What does His ascension mean for His reign now and His return?",
    apply:
      "Looking back over this year of Jesus' life, what has changed in how you know Him? Where will you be His witness, beginning close to home?",
  },
};
