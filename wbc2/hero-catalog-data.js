window.WBC2_HERO_CATALOG = {
  "classes": [
    {
      "id": "archmage",
      "name": "Archi-mag",
      "profession": "wizard",
      "description": "Archi-magowie, chociaż na początku słabi, z czasem mogą nauczyć się wszystkich zaklęć.",
      "stats": [
        -1,
        0,
        2,
        0
      ],
      "races": [
        "H",
        "E",
        "F"
      ],
      "casting": {
        "Healing": 3,
        "Necromancy": 3,
        "Pyromancy": 3,
        "Nature": 3,
        "Alchemy": 3,
        "Summoning": 3,
        "Illusion": 3,
        "Rune": 3,
        "Ice": 3,
        "Chaos": 3
      },
      "talents": [
        {
          "name": "Magiczna Ochrona",
          "description": "Zyskujesz stałą odporność na wszelkie obrażenia magiczne.",
          "cost": 8
        },
        {
          "name": "Wiedza Tajemna",
          "description": "Dostajesz premię +4 do zdolności Magicznych. Zwiększa ilość punktów Mana i zdolność rzucania czarów.",
          "cost": 5
        },
        {
          "name": "Dziesiąty Krąg",
          "description": "+3 do zaklęć we wszystkich dziesięciu dziedzinach magii.",
          "cost": 12
        },
        {
          "name": "Magiczna Akademia",
          "description": "Archi-mag otwiera szkołę magii i otrzymuje premię +10 to treningu.",
          "cost": 12
        }
      ]
    },
    {
      "id": "necromancer",
      "name": "Nekromanta",
      "profession": "wizard",
      "description": "Nekromanci rzucają zaklęcia przyzywania umarłych.",
      "stats": [
        0,
        0,
        2,
        -1
      ],
      "races": [
        "H",
        "U",
        "K"
      ],
      "casting": {
        "Necromancy": 10
      },
      "talents": [
        {
          "name": "Wampiryzm",
          "description": "Zyskujesz umiejętności Wampiryczne. Kiedy trafisz przeciwnika w walce, część jego energii przejdzie na ciebie.",
          "cost": 8
        },
        {
          "name": "Piekielne Wrota",
          "description": "+5 do zdolności Przyzywania. Dotyczy nawet jednostek nie rzucających zaklęć. Daje znajomość pierwszego zaklęcia Przyzywania, Przyzwania Kwazyta.",
          "cost": 5
        },
        {
          "name": "Mistrz Śmierci",
          "description": "Wszystkie zaklęcia Nekromancji mają silniejszy lub korzystniejszy efekt, pod warunkiem że powiedzie się ich rzucanie.",
          "cost": 12
        },
        {
          "name": "Wielki Mistrz Śmierci",
          "description": "Wszystkie zaklęcia Nekromancji mają silniejszy lub korzystniejszy efekt, pod warunkiem że powiedzie się ich rzucanie.",
          "cost": 20
        }
      ]
    },
    {
      "id": "illusionist",
      "name": "Iluzjonista",
      "profession": "wizard",
      "description": "Iluzjoniści są mistrzami zaklęć zmieniających rzeczywistość.",
      "stats": [
        0,
        0,
        0,
        1
      ],
      "races": [
        "H",
        "U",
        "W",
        "F"
      ],
      "casting": {
        "Illusion": 10
      },
      "talents": [
        {
          "name": "Krzyk Cienia",
          "description": "+4 do zdolności Nekromancji. Dotyczy nawet jednostek nie rzucających zaklęć. Daje znajomość pierwszego zaklęcia Nekromancji, Wskrzeszenia Szkieletu.",
          "cost": 5
        },
        {
          "name": "Magiczny Głos",
          "description": "Dostajesz premię +4 do zdolności Dowodzenia. Zwiększa zasięg Dowodzenia na polu bitwy.",
          "cost": 5
        },
        {
          "name": "Mistrz Iluzji",
          "description": "Wszystkie zaklęcia Iluzji mają silniejszy lub korzystniejszy efekt, pod warunkiem że powiedzie się ich rzucanie.",
          "cost": 12
        },
        {
          "name": "Wielki Mistrz Iluzji",
          "description": "Wszystkie zaklęcia Iluzji mają silniejszy lub korzystniejszy efekt, pod warunkiem że powiedzie się ich rzucanie.",
          "cost": 20
        }
      ]
    },
    {
      "id": "pyromancer",
      "name": "Piromanta",
      "profession": "wizard",
      "description": "Piromanci mogą wyrządzić ogromne szkody przy pomocy całego zestawu zaklęć ognistych.",
      "stats": [
        1,
        0,
        0,
        0
      ],
      "races": [
        "H",
        "V"
      ],
      "casting": {
        "Pyromancy": 10
      },
      "talents": [
        {
          "name": "Spętanie Ognia",
          "description": "Zyskujesz stałą odporność na ogień.",
          "cost": 8
        },
        {
          "name": "Podpalenie",
          "description": "Zyskujesz premię +10 do wszystkich ataków oraz szansę na podpalenie przeciwnika w czasie walki.",
          "cost": 6
        },
        {
          "name": "Mistrz Ognia",
          "description": "Wszystkie zaklęcia Piromancji mają silniejszy lub korzystniejszy efekt, pod warunkiem że powiedzie się ich rzucanie.",
          "cost": 12
        },
        {
          "name": "Wielki Mistrz Ognia",
          "description": "Wszystkie zaklęcia Piromancji mają silniejszy lub korzystniejszy efekt, pod warunkiem że powiedzie się ich rzucanie.",
          "cost": 20
        }
      ]
    },
    {
      "id": "alchemist",
      "name": "Alchemik",
      "profession": "wizard",
      "description": "Alchemicy są specjalistami od wytwarzania magicznych przedmiotów.",
      "stats": [
        0,
        0,
        1,
        0
      ],
      "races": [
        "H",
        "E",
        "W",
        "K",
        "F"
      ],
      "casting": {
        "Alchemy": 10
      },
      "talents": [
        {
          "name": "Zielarstwo",
          "description": "Premia +5 do zaklęć Uzdrawiających. Dotyczy nawet jednostek nie rzucających zaklęć. Daje znajomość pierwszego zaklęcia Uzdrawiającego, Samouzdrowienia.",
          "cost": 5
        },
        {
          "name": "Napój Leczniczy",
          "description": "Dostajesz premię +5 do zdrowia. Zwiększa ilość punktów zdrowia.",
          "cost": 5
        },
        {
          "name": "Mistrz Alchemii",
          "description": "Wszystkie zaklęcia Alchemii mają silniejszy lub korzystniejszy efekt, pod warunkiem że powiedzie się ich rzucanie.",
          "cost": 12
        },
        {
          "name": "Wielki Mistrz Alchemii",
          "description": "Wszystkie zaklęcia Alchemii mają silniejszy lub korzystniejszy efekt, pod warunkiem że powiedzie się ich rzucanie.",
          "cost": 20
        }
      ]
    },
    {
      "id": "summoner",
      "name": "Przyzywacz",
      "profession": "wizard",
      "description": "Przyzywacze przywołują i kontrolują Demony z krainy podziemia.",
      "stats": [
        0,
        1,
        0,
        0
      ],
      "races": [
        "H",
        "K",
        "V"
      ],
      "casting": {
        "Summoning": 10
      },
      "talents": [
        {
          "name": "Ogień Hadesu",
          "description": "Premia +5 do zdolności Piromancji. Dotyczy nawet jednostek nie rzucających zaklęć. Daje znajomość pierwszego zaklęcia Piromancji, Ognistej Dłoni.",
          "cost": 5
        },
        {
          "name": "Władca Demonów",
          "description": "Wszystkie przyzwane przez ciebie demony dostają premię +4 do zdolności Walki i +2 do Szybkości.",
          "cost": 5
        },
        {
          "name": "Mistrz Przyzywania",
          "description": "Wszystkie zaklęcia Przyzywania mają silniejszy lub korzystniejszy efekt, pod warunkiem że powiedzie się ich rzucanie.",
          "cost": 12
        },
        {
          "name": "Wielki Mistrz Przyzywania",
          "description": "Wszystkie zaklęcia Przyzywania mają silniejszy lub korzystniejszy efekt, pod warunkiem że powiedzie się ich rzucanie.",
          "cost": 20
        }
      ]
    },
    {
      "id": "paladin",
      "name": "Paladyn",
      "profession": "priest",
      "description": "Paladyni są świętymi wojownikami, znającymi zaklęcia uzdrawiania i tajniki alchemii.",
      "stats": [
        0,
        0,
        0,
        1
      ],
      "races": [
        "H",
        "E"
      ],
      "casting": {
        "Healing": 4,
        "Alchemy": 4
      },
      "talents": [
        {
          "name": "Przejęcie",
          "description": "Dostajesz premię +5 do zdolności Przejęcia.",
          "cost": 5
        },
        {
          "name": "Medytacja",
          "description": "Podwaja prędkość regeneracji Mana.",
          "cost": 9
        },
        {
          "name": "Wielki Paladyn",
          "description": "Potraja obrażenia wyrządzane wszystkim Nieumarłym istotom.",
          "cost": 10
        },
        {
          "name": "Mistrz Magii",
          "description": "Wszystkie zaklęcia Alchemiczne i Uzdrawiające mają silniejszy lub korzystniejszy efekt, pod warunkiem że powiedzie się ich rzucanie.",
          "cost": 14
        }
      ]
    },
    {
      "id": "druid",
      "name": "Druid",
      "profession": "priest",
      "description": "Druidzi mogą przyzywać i kontrolować siły natury.",
      "stats": [
        0,
        0,
        1,
        0
      ],
      "races": [
        "H",
        "B",
        "W"
      ],
      "casting": {
        "Nature": 10
      },
      "talents": [
        {
          "name": "Tresura",
          "description": "Wszystkie jednostki kawalerii są o połowę tańsze.",
          "cost": 8
        },
        {
          "name": "Władca Drzew",
          "description": "Treanty są o połowę tańsze.",
          "cost": 5
        },
        {
          "name": "Mistrz Natury",
          "description": "Wszystkie zaklęcia Natury mają silniejszy lub korzystniejszy efekt, pod warunkiem że powiedzie się ich rzucanie.",
          "cost": 12
        },
        {
          "name": "Wielki Mistrz Natury",
          "description": "Wszystkie zaklęcia Natury mają silniejszy lub korzystniejszy efekt, pod warunkiem że powiedzie się ich rzucanie.",
          "cost": 20
        }
      ]
    },
    {
      "id": "fighter",
      "name": "Wojownik",
      "profession": "warrior",
      "description": "Wojownicy są dobrze opancerzonymi jednostkami trudnymi do pokonania w bezpośrednim starciu.",
      "stats": [
        0,
        1,
        0,
        0
      ],
      "races": [
        "H",
        "D",
        "U",
        "B",
        "M",
        "O",
        "E",
        "W",
        "K",
        "A",
        "V"
      ],
      "casting": {},
      "talents": [
        {
          "name": "Zbrojmistrz",
          "description": "Dostajesz premię +6 do Treningu.",
          "cost": 6
        },
        {
          "name": "Znajomość Oręża",
          "description": "Dostajesz premię +6 do Walki.",
          "cost": 8
        },
        {
          "name": "Znajomość Broni",
          "description": "Dostajesz stałą premię +15 do obrażeń.",
          "cost": 6
        },
        {
          "name": "Generał",
          "description": "Dostajesz premię +5 do zdolności Dowodzenia.",
          "cost": 5
        }
      ]
    },
    {
      "id": "barbarian",
      "name": "Barbarzyńca",
      "profession": "warrior",
      "description": "Barbarzyńcy są szybkimi, przebiegłymi i umiejętnymi wojownikami.",
      "stats": [
        1,
        0,
        0,
        0
      ],
      "races": [
        "H",
        "B",
        "M"
      ],
      "casting": {},
      "talents": [
        {
          "name": "Zwiad",
          "description": "Bohater będzie widział na znacznie większą odległość.",
          "cost": 3
        },
        {
          "name": "Jeździectwo",
          "description": "Skraca o połowę czas potrzebny na tworzenie wszystkich jednostek kawalerii.",
          "cost": 8
        },
        {
          "name": "Bieg",
          "description": "Dostajesz premię +6% do Szybkości. Zwiększa zarówno szybkość przemieszczania się, jak i ataku.",
          "cost": 9
        },
        {
          "name": "Szaman",
          "description": "+5 do zaklęć Natury. Dotyczy nawet jednostek nie rzucających zaklęć. Daje znajomość pierwszego zaklęcia Natury, Przyzywania Duszka.",
          "cost": 5
        }
      ]
    },
    {
      "id": "ranger",
      "name": "Zwiadowca",
      "profession": "warrior",
      "description": "Zwiadowcy są dobrymi wojownikami, żyjącymi w zgodzie z siłami natury.",
      "stats": [
        0,
        0,
        1,
        0
      ],
      "races": [
        "H",
        "B",
        "W"
      ],
      "casting": {
        "Nature": 5
      },
      "talents": [
        {
          "name": "Zielarstwo",
          "description": "Premia +5 do zaklęć Uzdrawiających. Dotyczy nawet jednostek nie rzucających zaklęć. Daje znajomość pierwszego zaklęcia Uzdrawiającego, Samouzdrowienia.",
          "cost": 5
        },
        {
          "name": "Władca Lasu",
          "description": "Wszystkie Jednorożce są o połowę tańsze.",
          "cost": 5
        },
        {
          "name": "Oswajanie",
          "description": "Tworzenie istot latających, takich jak Gryfony i Pegazy, zajmuje o połowę mniej czasu.",
          "cost": 7
        },
        {
          "name": "Mistrz Natury",
          "description": "Wszystkie zaklęcia Natury mają silniejszy lub korzystniejszy efekt, pod warunkiem że powiedzie się ich rzucanie.",
          "cost": 12
        }
      ]
    },
    {
      "id": "thief",
      "name": "Złodziej",
      "profession": "rogue",
      "description": "Złodzieje są szybcy, sprytni i przebiegli.",
      "stats": [
        0,
        1,
        0,
        0
      ],
      "races": [
        "H",
        "O",
        "W",
        "F"
      ],
      "casting": {},
      "talents": [
        {
          "name": "Bandytyzm",
          "description": "Dostajesz stałą premię +2 sztuki Złota do przychodu, dokładnie tak jak kiedy posiadasz dodatkową Kopalnię Złota poziomu 2.",
          "cost": 4
        },
        {
          "name": "Targowanie się",
          "description": "Dostajesz premię +6 do wszystkich zdolności Handlowych. Zmniejsza koszt tworzenia jednostek i budynków.",
          "cost": 9
        },
        {
          "name": "Kamuflaż",
          "description": "+5 do zdolności Iluzji. Dotyczy nawet jednostek nie rzucających zaklęć. Daje znajomość pierwszego zaklęcia Iluzji, Cienia.",
          "cost": 7
        },
        {
          "name": "Cios w Plecy",
          "description": "Dostajesz premię +3 do Zabójstwa. Dzięki temu twoje szanse zabicia przeciwnika jednym ciosem wzrastają o 3%.",
          "cost": 10
        }
      ]
    },
    {
      "id": "assassin",
      "name": "Zabójca",
      "profession": "rogue",
      "description": "Zabójcy często zabijają ofiarę pojedynczym ciosem.",
      "stats": [
        1,
        0,
        0,
        0
      ],
      "races": [
        "H",
        "M",
        "O",
        "K",
        "A",
        "V"
      ],
      "casting": {},
      "talents": [
        {
          "name": "Zamach",
          "description": "Dostajesz premię +4 do zdolności Zabójstwa. Dzięki temu twoje szanse na zabicie przeciwnika jednym ciosem wzrastają o 4%.",
          "cost": 5
        },
        {
          "name": "Trucizna",
          "description": "Dostajesz premię +4 do zdolności Zabójstwa. Dzięki temu twoje szanse na zabicie przeciwnika jednym ciosem wzrastają o 4%.",
          "cost": 5
        },
        {
          "name": "Zabójczy Cios",
          "description": "Dostajesz premię +4 do zdolności Zabójstwa. Dzięki temu twoje szanse na zabicie przeciwnika jednym ciosem wzrastają o 4%.",
          "cost": 5
        },
        {
          "name": "Garota",
          "description": "Dostajesz premię +4 do zdolności Zabójstwa. Dzięki temu twoje szanse na zabicie przeciwnika jednym ciosem wzrastają o 4%.",
          "cost": 5
        }
      ]
    },
    {
      "id": "bard",
      "name": "Bard",
      "profession": "rogue",
      "description": "Bardowie nadają się do każdego zadania.",
      "stats": [
        -1,
        0,
        0,
        2
      ],
      "races": [
        "H",
        "W",
        "F"
      ],
      "casting": {},
      "talents": [
        {
          "name": "Pieśń Bohaterów",
          "description": "Dostajesz premię +6 do Morale. Zwiększy to zdolności bojowe i prędkość twoich żołnierzy.",
          "cost": 4
        },
        {
          "name": "Pieśń Bitwy",
          "description": "Dostajesz premię +5 do zdolności Dowodzenia. Zwiększa to zasięg Dowodzenia na polu bitwy.",
          "cost": 5
        },
        {
          "name": "Pieśń Uroku",
          "description": "Dostajesz premię +5 do Przejęcia. Pozwala to tobie i twoim Generałom na szybsze przechwytywanie budynków.",
          "cost": 4
        },
        {
          "name": "Pieśń Kamienia",
          "description": "Dostajesz premię +10 do Odporności. Zwiększa odporność twoich żołnierzy na efekty psychologiczne.",
          "cost": 5
        }
      ]
    },
    {
      "id": "runemaster",
      "name": "Mistrz Runów",
      "profession": "priest",
      "description": "Mistrzowie Runów potrafią przyzywać potężne siły ziemi i skał.",
      "stats": [
        1,
        0,
        0,
        0
      ],
      "races": [
        "D",
        "A"
      ],
      "casting": {
        "Rune": 10
      },
      "talents": [
        {
          "name": "Tajniki Alchemii",
          "description": "+5% do zdolności Alchemicznych. Dotyczy nawet jednostek nie rzucających zaklęć. Daje znajomość pierwszego zaklęcia Alchemicznego, Mniejszego Przedmiotu.",
          "cost": 5
        },
        {
          "name": "Księga Wiedzy",
          "description": "Dostajesz premię +5 do zdolności Magicznych. Pomoże ci to w rzucaniu zaklęć, a także zwiększy ilość punktów Mana.",
          "cost": 5
        },
        {
          "name": "Mistrz Runów",
          "description": "Wszystkie zaklęcia Runiczne mają silniejszy lub korzystniejszy efekt, pod warunkiem że powiedzie się ich rzucanie.",
          "cost": 12
        },
        {
          "name": "Wielki Mistrz Runów",
          "description": "Wszystkie zaklęcia Runiczne mają silniejszy lub korzystniejszy efekt, pod warunkiem że powiedzie się ich rzucanie.",
          "cost": 20
        }
      ]
    },
    {
      "id": "healer",
      "name": "Uzdrawiacz",
      "profession": "priest",
      "description": "Uzdrawiacze znają się na medycynie i zaklęciach uzdrawiających.",
      "stats": [
        0,
        1,
        0,
        0
      ],
      "races": [
        "H",
        "E",
        "W",
        "F"
      ],
      "casting": {
        "Healing": 10
      },
      "talents": [
        {
          "name": "Aura Elcora",
          "description": "Twoje jednostki regenerują się 50% szybciej.",
          "cost": 3
        },
        {
          "name": "Dotyk Czystości",
          "description": "+50% premii do każdego zaklęcia Uzdrawiającego.",
          "cost": 5
        },
        {
          "name": "Mistrz Uzdrowienia",
          "description": "Wszystkie zaklęcia Uzdrawiające mają silniejszy lub korzystniejszy efekt, pod warunkiem że powiedzie się ich rzucanie.",
          "cost": 12
        },
        {
          "name": "Wielki Mistrz Uzdrowienia",
          "description": "Wszystkie zaklęcia Uzdrawiające mają silniejszy lub korzystniejszy efekt, pod warunkiem że powiedzie się ich rzucanie.",
          "cost": 20
        }
      ]
    },
    {
      "id": "shaman",
      "name": "Szaman",
      "profession": "priest",
      "description": "Szamani potrafią kontrolować nieprzewidywalne siły chaosu, samemu nie ponosząc żadnego uszczerbku na zdrowiu.",
      "stats": [
        -1,
        0,
        2,
        0
      ],
      "races": [
        "B",
        "M",
        "O",
        "K"
      ],
      "casting": {
        "Chaos": 10
      },
      "talents": [
        {
          "name": "Omen",
          "description": "Dostajesz premię +2 do każdej z dziesięciu zdolności: Walki, Szybkości, Morale itd.",
          "cost": 9
        },
        {
          "name": "Wyostrzone Zmysły",
          "description": "+5 do zdolności Natury. Dotyczy nawet jednostek nie rzucających zaklęć. Daje znajomość pierwszego zaklęcia Natury, Przyzwania Duszka.",
          "cost": 5
        },
        {
          "name": "Mistrz Chaosu",
          "description": "Wszystkie zaklęcia Chaosu mają silniejszy lub korzystniejszy efekt, pod warunkiem że powiedzie się ich rzucanie.",
          "cost": 12
        },
        {
          "name": "Wielki Mistrz Chaosu",
          "description": "Wszystkie zaklęcia Chaosu mają silniejszy lub korzystniejszy efekt, pod warunkiem że powiedzie się ich rzucanie.",
          "cost": 20
        }
      ]
    },
    {
      "id": "merchant",
      "name": "Handlarz",
      "profession": "rogue",
      "description": "Handlarze potrafią wytargować niskie ceny na żołnierzy i budowle.",
      "stats": [
        0,
        0,
        0,
        1
      ],
      "races": [
        "H",
        "D",
        "W",
        "A"
      ],
      "casting": {},
      "talents": [
        {
          "name": "Mistrz Handlu",
          "description": "Dostajesz premię +6 do zdolności Handlu. Zmniejsza to zarówno koszty budowli, jak i żołnierzy.",
          "cost": 9
        },
        {
          "name": "Targowanie się",
          "description": "Dostajesz lepszy przelicznik (66% zamiast 50%) na Targach, w Zajazdach i u Handlarzy kiedy sprzedajesz surowce podczas bitwy.",
          "cost": 6
        },
        {
          "name": "Bogactwo",
          "description": "Dostajesz stałą premię +1 do wszystkich surowców, taką samą jaka płynie z posiadania 4 Kopalni poziomu 1.",
          "cost": 6
        },
        {
          "name": "Obecność",
          "description": "Dostajesz premię +4 do Morale.",
          "cost": 4
        }
      ]
    },
    {
      "id": "icemage",
      "name": "Mag Lodu",
      "profession": "wizard",
      "description": "Magowie Lodu są władcami mrozu i zimna.",
      "stats": [
        0,
        -1,
        2,
        0
      ],
      "races": [
        "H",
        "U",
        "E",
        "K",
        "F"
      ],
      "casting": {
        "Ice": 10
      },
      "talents": [
        {
          "name": "Łuska",
          "description": "Obrażenia w walce wręcz wzrastają o +10.",
          "cost": 6
        },
        {
          "name": "Lodowa Zbroja",
          "description": "Zyskujesz odporność na ogień. Wszystkie pozostałe wskaźniki pancerza wzrastają o +1.",
          "cost": 10
        },
        {
          "name": "Mistrz Lodu",
          "description": "Wszystkie zaklęcia Lodu mają silniejszy lub korzystniejszy efekt, pod warunkiem że powiedzie się ich rzucanie.",
          "cost": 12
        },
        {
          "name": "Wielki Mistrz Lodu",
          "description": "Wszystkie zaklęcia Lodu mają silniejszy lub korzystniejszy efekt, pod warunkiem że powiedzie się ich rzucanie.",
          "cost": 20
        }
      ]
    },
    {
      "id": "deathknight",
      "name": "Rycerz Śmierci",
      "profession": "warrior",
      "description": "Rycerze Śmierci to źli wojownicy, posłuszni siłom chaosu.",
      "stats": [
        2,
        0,
        0,
        -1
      ],
      "races": [
        "U",
        "K",
        "V"
      ],
      "casting": {
        "Chaos": 5
      },
      "talents": [
        {
          "name": "Sekrety",
          "description": "+5 do zaklęć Chaosu.",
          "cost": 5
        },
        {
          "name": "Mroźny Władca",
          "description": "Premia +5 do zdolności Lodu. Dotyczy nawet jednostek nie rzucających zaklęć. Daje znajomość pierwszego zaklęcia Lodu, Lodowej Dłoni.",
          "cost": 7
        },
        {
          "name": "Nieludzka Siła",
          "description": "Obrażenia w walce wręcz wzrastają o +15.",
          "cost": 6
        },
        {
          "name": "Mistrz Chaosu",
          "description": "Wszystkie zaklęcia Chaosu mają silniejszy lub korzystniejszy efekt, pod warunkiem że powiedzie się ich rzucanie.",
          "cost": 14
        }
      ]
    }
  ],
  "raceTalents": {
    "H": [
      {
        "name": "Złota Rączka",
        "description": "-25% kosztów wszystkich zdolności kupowanych w twoich budowlach (jak na przykład Dochód I-III, Morale I-III itd.)",
        "cost": 5
      },
      {
        "name": "Badania Naukowe",
        "description": "+5% do zdolności Alchemicznych. Dotyczy nawet jednostek nie rzucających zaklęć. Daje znajomość pierwszego zaklęcia Alchemicznego, Mniejszego Przedmiotu.",
        "cost": 5
      },
      {
        "name": "Rycerz Dowódca",
        "description": "W przypadku Ludzi, za Rycerzy będziesz płacić tylko połowę ceny.",
        "cost": 6
      }
    ],
    "D": [
      {
        "name": "Znajomość Runów",
        "description": "+5 do zdolności rzucania zaklęć Runicznych. Dotyczy nawet jednostek nie rzucających zaklęć. Daje znajomość pierwszego zaklęcia Runicznego, Kamiennej Skóry.",
        "cost": 5
      },
      {
        "name": "Krasnoludzka Zbroja",
        "description": "+1 do podstawowego poziomu zbroi przeciwko wszystkim rodzajom obrażeń.",
        "cost": 4
      },
      {
        "name": "Krasnoludzki Młot",
        "description": "Premia +10 do Obrażeń. Kumuluje się z innymi specjalnymi zdolnościami zwiększającymi Obrażenia.",
        "cost": 5
      }
    ],
    "U": [
      {
        "name": "Władca Upiorów",
        "description": "+5 do Nekromancji. Dotyczy nawet jednostek nie rzucających zaklęć. Daje znajomość pierwszego zaklęcia Nekromancji, Wskrzeszenia Szkieletu.",
        "cost": 5
      },
      {
        "name": "Mroczne Wezwanie",
        "description": "+5 do zdolności Przyzywania. Dotyczy nawet jednostek nie rzucających zaklęć. Daje znajomość pierwszego zaklęcia Przyzywania, Przyzwania Kwazyta.",
        "cost": 6
      },
      {
        "name": "Władca Czaszek",
        "description": "Tworzenie szkieletów jest o połowę tańsze.",
        "cost": 5
      }
    ],
    "B": [
      {
        "name": "Śledzenie",
        "description": "Dostajesz premię +3 do Szybkości. Zwiększa zarówno szybkość przemieszczania się, jak i ataku.",
        "cost": 4
      },
      {
        "name": "Mieszkaniec Równin",
        "description": "Wszystkie jednostki Barbarzyńskie są tańsze o 25%.",
        "cost": 8
      },
      {
        "name": "Pogromca",
        "description": "Potraja obrażenia wyrządzane wszystkim dużym istotom.",
        "cost": 10
      }
    ],
    "M": [
      {
        "name": "Kapłan Ognia",
        "description": "+5 do Piromancji. Dotyczy nawet jednostek nie rzucających zaklęć. Daje znajomość pierwszego zaklęcia Piromancji, Ognistej Dłoni.",
        "cost": 5
      },
      {
        "name": "Posoka",
        "description": "Dostajesz premię +10 do Obrażeń. Kumuluje się z innymi zdolnościami specjalnymi które podnoszą Obrażenia.",
        "cost": 4
      },
      {
        "name": "Szarża",
        "description": "Dostajesz premię +3 do Szybkości. Zwiększa zarówno szybkość przemieszczania się, jak i ataku.",
        "cost": 3
      }
    ],
    "O": [
      {
        "name": "Przywódca Hordy",
        "description": "W przypadku Orków obniża o 25% koszty tworzenia żołnierzy, czyli: Koboldów, Goblinów, Orków, Wilczych Jeźdźców, Trolli, Ogrów, Szamanów i Olbrzymów.",
        "cost": 5
      },
      {
        "name": "Ork Senior",
        "description": "Dostajesz premię +4 do zdolności Dowodzenia. Zwiększa zasięg Dowodzenia, pozwala na zaznaczenie większej ilości jednostek naraz, a także zwiększa ilość jednostek jaką możesz posiadać w swojej świcie.",
        "cost": 5
      },
      {
        "name": "Zaklinanie",
        "description": "+5 do zdolności Chaosu. Dotyczy nawet jednostek nie rzucających zaklęć. Daje znajomość pierwszego zaklęcia Chaosu, Przemiany Bitwy.",
        "cost": 5
      }
    ],
    "E": [
      {
        "name": "Ścieżka Elcora",
        "description": "+5 do zdolności Uzdrawiania. Dotyczy nawet jednostek nie rzucających zaklęć. Daje znajomość pierwszego zaklęcia Uzdrawiającego, Samouzdrowienia.",
        "cost": 5
      },
      {
        "name": "Złoty Generał",
        "description": "Premia +5 do zdolności Dowodzenia. Zwiększy to twój promień oddziaływania na żołnierzy na polu walki.",
        "cost": 8
      },
      {
        "name": "Złoty Żywiciel",
        "description": "Możesz kupić Run Animos za połowę ceny. Run ten pozwala na tworzenie kawalerii i wspomaga produkcję Jednorożców (wraz z Runem Vivos).",
        "cost": 3
      }
    ],
    "W": [
      {
        "name": "Magia Druidów",
        "description": "+5 do zdolności Natury. Dotyczy nawet jednostek nie rzucających zaklęć. Daje znajomość pierwszego zaklęcia Natury, Przyzywania Duszka.",
        "cost": 5
      },
      {
        "name": "Zwiad",
        "description": "Bohater będzie widział na znacznie większą odległość.",
        "cost": 3
      },
      {
        "name": "Władca Niebios",
        "description": "Możesz nabyć Run Cielos za połowę ceny. Pozwala on na tworzenie łuczników i wspomaga produkcję Treantów (wraz z Runem Arbos).",
        "cost": 3
      }
    ],
    "K": [
      {
        "name": "Mroczne Ostrze",
        "description": "Premia +4 do zdolności Zabójstwa. Dzięki temu masz o 4% większą szansę na zabicie wroga za pierwszym ciosem.",
        "cost": 5
      },
      {
        "name": "Mroczne Rytuały",
        "description": "+5 do zdolności Przyzywania.  Dotyczy nawet jednostek nie rzucających zaklęć. Daje znajomość pierwszego zaklęcia Przyzywania, Przyzwania Kwazyta.",
        "cost": 5
      },
      {
        "name": "Czarnoksięstwo",
        "description": "Możesz nabyć Run Manos za połowę ceny. Pozwala on na tworzenie Czarnoksiężników i wspomaga produkcję Zabójców (wraz z Runem Mortos).",
        "cost": 3
      }
    ],
    "F": [
      {
        "name": "Magiczny Proszek",
        "description": "Dostajesz premię +5 do Iluzji. Dotyczy nawet jednostek nie rzucających zaklęć. Daje znajomość pierwszego zaklęcia Iluzji, Cienia.",
        "cost": 6
      },
      {
        "name": "Magiczne Skrzydła",
        "description": "Dostajesz premię +5 do Szybkości. Zwiększa zarówno prędkość przemieszczania się, jak i ataku.",
        "cost": 5
      },
      {
        "name": "Tęcza",
        "description": "Dostajesz stałą premię +1 do wszystkich surowców, taką samą jaka płynie z posiadania 4 Kopalni poziomu 1.",
        "cost": 7
      }
    ],
    "A": [
      {
        "name": "Mroczne Runy",
        "description": "Dodają premię +5 do zdolności Chaosu i zaklęć Runicznych. Dotyczy nawet jednostek nie rzucających zaklęć. Dają znajomość pierwszego zaklęcia Chaosu i Runów, Przemiany Bitwy i Kamiennej Skóry.",
        "cost": 10
      },
      {
        "name": "Inżynier",
        "description": "Koszt wszystkich machin oblężniczych (w tym Golemów) zostaje obniżony o 25%.",
        "cost": 7
      },
      {
        "name": "Mroczna Kolczuga",
        "description": "Dostajesz premię +1 do podstawowej zbroi przeciwko wszystkim rodzajom obrażeń.",
        "cost": 4
      }
    ],
    "V": [
      {
        "name": "Czarne Wrota",
        "description": "Premia +5 do zdolności Przyzywania. Dotyczy nawet jednostek nie rzucających zaklęć. Dają znajomość pierwszego zaklęcia Przyzywania, Przyzwania Kwazyta.",
        "cost": 5
      },
      {
        "name": "Bezcielesny",
        "description": "Premia +1 do twojej podstawowej zbroi przeciwko wszystkim formom obrażeń.",
        "cost": 6
      },
      {
        "name": "Żywa Pochodnia",
        "description": "Dostajesz premię +15 do obrażeń w bezpośrednim starciu i zyskujesz możliwość podpalania przeciwnika.",
        "cost": 12
      }
    ]
  },
  "schools": [
    {
      "id": "Common",
      "name": "Zwyczajne Zaklęcia",
      "spells": [
        {
          "id": "00",
          "name": "Tarcza",
          "description": "Zwiększa wytrzymałość zbroi rzucającego zaklęcie",
          "level": null,
          "mana": 5,
          "modifier": 0,
          "effects": [
            [
              "Normalna",
              "Daje premię +1 do Zbroi rzucającego, działającą przez 30 sekund."
            ],
            [
              "Mistrz",
              "Daje premię +2 do Zbroi rzucającego, działającą przez 60 sekund."
            ],
            [
              "Wielki Mistrz",
              "Daje premię +3 do Zbroi rzucającego, działającą przez 90 sekund."
            ]
          ]
        },
        {
          "id": "01",
          "name": "Srebrna Strzała",
          "description": "Pozwala rzucającemu zaklęcie wystrzelić magiczne srebrne strzały",
          "level": null,
          "mana": 10,
          "modifier": 0,
          "effects": [
            [
              "Normalna",
              "Umożliwia rzucającemu wstrzeliwanie magicznych, srebrnych strzał o zasięgu 6, zadających 30 punktów obrażeń kłutych (działa przez 30 sekund)."
            ],
            [
              "Mistrz",
              "Umożliwia rzucającemu wstrzeliwanie magicznych, srebrnych strzał o zasięgu 8, zadających 40 punktów obrażeń kłutych (działa przez 60 sekund)."
            ],
            [
              "Wielki Mistrz",
              "Umożliwia rzucającemu wstrzeliwanie magicznych, srebrnych strzał o zasięgu 10, zadających 50 punktów obrażeń kłutych (działa przez 90 sekund)."
            ]
          ]
        },
        {
          "id": "02",
          "name": "Heroizm",
          "description": "Zwiększa zasięg dowodzenia rzucającego zaklęcie",
          "level": null,
          "mana": 10,
          "modifier": 0,
          "effects": [
            [
              "Normalna",
              "Daje premię +2 do zasięgu dowodzenia rzucającego, działającą przez 30 sekund."
            ],
            [
              "Mistrz",
              "Daje premię +4 do zasięgu dowodzenia rzucającego, działającą przez 60 sekund."
            ],
            [
              "Wielki Mistrz",
              "Daje premię +6 do zasięgu dowodzenia rzucającego, działającą przez 90 sekund."
            ]
          ]
        }
      ]
    },
    {
      "id": "Healing",
      "name": "Zaklęcia Uzdrawiające",
      "spells": [
        {
          "id": "03",
          "name": "Samouzdrowienie",
          "description": "Uzdrawia o kilka punktów rzucającego zaklęcie",
          "level": 1,
          "mana": 8,
          "modifier": 1,
          "effects": [
            [
              "Normalna",
              "Przywraca rzucającemu 50 punktów zdrowia."
            ],
            [
              "Mistrz",
              "Przywraca rzucającemu 150 punktów zdrowia."
            ],
            [
              "Wielki Mistrz",
              "Przywraca rzucającemu 250 punktów zdrowia."
            ]
          ]
        },
        {
          "id": "04",
          "name": "Uzdrawianie",
          "description": "Leczy pobliskie jednostki z chorób i zatruć",
          "level": 1,
          "mana": 8,
          "modifier": 0,
          "effects": [
            [
              "Normalna",
              "Leczy wszystkie jednostki w połowicznym zasięgu dowodzenia ze skutków zarazy i trucizny."
            ],
            [
              "Mistrz",
              "Leczy wszystkie jednostki w zasięgu dowodzenia ze skutków zarazy i trucizny."
            ],
            [
              "Wielki Mistrz",
              "Leczy wszystkie jednostki w zasięgu dowodzenia ze skutków zarazy i trucizny oraz przywraca im 50 punktów zdrowia."
            ]
          ]
        },
        {
          "id": "05",
          "name": "Błogosławieństwo",
          "description": "Zwiększa Morale rzucającego zaklęcie",
          "level": 1,
          "mana": 8,
          "modifier": 0,
          "effects": [
            [
              "Normalna",
              "Daje premię +2 do Morale rzucającego, działającą przez 1 minutę."
            ],
            [
              "Mistrz",
              "Daje premię 4 do Morale rzucającego, działającą przez 2 minuty."
            ],
            [
              "Wielki Mistrz",
              "Daje premię +6 do Morale rzucającego, działającą przez 3 minuty."
            ]
          ]
        },
        {
          "id": "06",
          "name": "Biały Stróż",
          "description": "Chroni jednostki od skutków psychologicznych",
          "level": 1,
          "mana": 6,
          "modifier": 0,
          "effects": [
            [
              "Normalna",
              "Chroni wszelkie jednostki w zasięgu dowodzenia przed skutkami ataków psychologicznych, zwiększając ich Odporność o 8 na okres 1 minuty."
            ],
            [
              "Mistrz",
              "Chroni wszelkie jednostki w zasięgu dowodzenia przed skutkami ataków psychologicznych, zwiększając ich Odporność o 10 na okres 2 minut."
            ],
            [
              "Wielki Mistrz",
              "Chroni wszelkie jednostki w zasięgu dowodzenia przed skutkami ataków psychologicznych, zwiększając ich Odporność o 12 na okres 4 minut."
            ]
          ]
        },
        {
          "id": "07",
          "name": "Uzdrawianie Zbiorowe",
          "description": "Uzdrawia o kilka punktów pobliskie jednostki",
          "level": 2,
          "mana": 15,
          "modifier": 0,
          "effects": [
            [
              "Normalna",
              "Przywraca wszystkim jednostkom w zasięgu dowodzenia 50 punktów zdrowia."
            ],
            [
              "Mistrz",
              "Przywraca wszystkim jednostkom w zasięgu dowodzenia 100 punktów zdrowia."
            ],
            [
              "Wielki Mistrz",
              "Przywraca wszystkim jednostkom w zasięgu dowodzenia 200 punktów zdrowia."
            ]
          ]
        },
        {
          "id": "08",
          "name": "Wzmocnienie",
          "description": "Zwiększa prędkość niektórych pobliskich jednostek",
          "level": 2,
          "mana": 16,
          "modifier": -2,
          "effects": [
            [
              "Normalna",
              "Zwiększa Szybkość wszystkich jednostek z wyjątkiem Nieumarłych w zasięgu dowodzenia o 2 na okres 1 minuty."
            ],
            [
              "Mistrz",
              "Zwiększa Szybkość wszystkich jednostek z wyjątkiem Nieumarłych w zasięgu dowodzenia o 3 na okres 1 minuty."
            ],
            [
              "Wielki Mistrz",
              "Zwiększa Szybkość wszystkich jednostek z wyjątkiem Nieumarłych w zasięgu dowodzenia o 4 na okres 1 minuty."
            ]
          ]
        },
        {
          "id": "09",
          "name": "Słońce",
          "description": "Zatrzymuje deszcz i zmienia noc w dzień",
          "level": 2,
          "mana": 10,
          "modifier": 1,
          "effects": [
            [
              "Normalna",
              "Wstrzymuje deszcz i zmienia noc w dzień, a także przywraca rzucającemu 50 punktów zdrowia."
            ],
            [
              "Mistrz",
              "Wstrzymuje deszcz i zmienia noc w dzień, a także przywraca rzucającemu 75 punktów zdrowia."
            ],
            [
              "Wielki Mistrz",
              "Wstrzymuje deszcz i zmienia noc w dzień, a także przywraca rzucającemu 100 punktów zdrowia."
            ]
          ]
        },
        {
          "id": "10",
          "name": "Duże Uzdrowienie",
          "description": "Całkowicie uzdrawia wszystkie jednostki",
          "level": 3,
          "mana": 40,
          "modifier": -2,
          "effects": [
            [
              "Normalna",
              "Leczy 32 jednostki znajdujące się najbliżej rzucającego ze skutków zarazy i trucizny oraz przywraca im 50 punktów zdrowia."
            ],
            [
              "Mistrz",
              "Leczy 32 jednostki znajdujące się najbliżej rzucającego ze skutków zarazy i trucizny oraz przywraca im 150 punktów zdrowia."
            ],
            [
              "Wielki Mistrz",
              "Leczy 32 jednostki znajdujące się najbliżej rzucającego ze skutków zarazy i trucizny oraz przywraca im 500 punktów zdrowia."
            ]
          ]
        },
        {
          "id": "11",
          "name": "Stróż Życia",
          "description": "Chroni bohatera od śmierci w walce",
          "level": 3,
          "mana": 40,
          "modifier": -1,
          "effects": [
            [
              "Normalna",
              "Automatycznie przywraca rzucającemu wszystkie punkty zdrowia, jeśli spadną do 0, ale tylko raz przez cały okres działania zaklęcia (2 minuty)."
            ],
            [
              "Mistrz",
              "Automatycznie przywraca rzucającemu wszystkie punkty zdrowia, jeśli spadną do 0, ale tylko raz przez cały okres działania zaklęcia (3 minuty)."
            ],
            [
              "Wielki Mistrz",
              "Automatycznie przywraca rzucającemu wszystkie punkty zdrowia, jeśli spadną do 0, ale tylko raz przez cały okres działania zaklęcia (4 minuty)."
            ]
          ]
        },
        {
          "id": "12",
          "name": "Zmartwychwstanie",
          "description": "Wskrzesza zabite jednostki",
          "level": 4,
          "mana": 60,
          "modifier": -4,
          "effects": [
            [
              "Normalna",
              "Pozwala wskrzesić martwych (tylko własne jednostki) w zasięgu dowodzenia i wysłać ich do walki. Nie posiadają oni jednak zdobytych przed śmiercią medali."
            ],
            [
              "Mistrz",
              "Pozwala wskrzesić martwych (tylko własne jednostki) w zasięgu dowodzenia i wysłać ich do walki. Nie posiadają oni jednak zdobytych przed śmiercią medali."
            ],
            [
              "Wielki Mistrz",
              "Pozwala wskrzesić martwych (jednostki własne i wroga) w zasięgu dowodzenia i wysłać ich do walki. Nie posiadają oni jednak zdobytych przed śmiercią medali."
            ]
          ]
        }
      ]
    },
    {
      "id": "Necromancy",
      "name": "Zaklęcia Nekromancji",
      "spells": [
        {
          "id": "13",
          "name": "Wskrzeszenie Szkieletu",
          "description": "Wskrzesza szkielety, aby służyły rzucającemu zaklęcie",
          "level": 1,
          "mana": 8,
          "modifier": 0,
          "effects": [
            [
              "Normalna",
              "Wskrzesza 1 Szkielet, by służył rzucającemu. Jeśli w zasięgu dowodzenia znajduje się Mroczny Portal, wskrzeszany jest Szkielet z 20 PD."
            ],
            [
              "Mistrz",
              "Wskrzesza 1 Szkielet z 20 PD, by służył rzucającemu. Jeśli w zasięgu dowodzenia znajduje się Mroczny Portal, wskrzeszany jest Szkielet z 40 PD."
            ],
            [
              "Wielki Mistrz",
              "Wskrzesza 1 Szkielet z 40 PD, by służył rzucającemu. Jeśli w zasięgu dowodzenia znajduje się Mroczny Portal, wskrzeszany jest Szkielet z 80 PD."
            ]
          ]
        },
        {
          "id": "14",
          "name": "Wskrześ Zombie",
          "description": "Wskrzesza zombie, aby służyły rzucającemu zaklęcie",
          "level": 1,
          "mana": 8,
          "modifier": 0,
          "effects": [
            [
              "Normalna",
              "Wskrzesza 1 Zombie, by służył rzucającemu. Jeśli w zasięgu dowodzenia znajduje się Mroczny Portal, wskrzeszany jest Zombie z 20 PD."
            ],
            [
              "Mistrz",
              "Wskrzesza 1 Zombie z 20 PD, by służył rzucającemu. Jeśli w zasięgu dowodzenia znajduje się Mroczny Portal, wskrzeszany jest Zombie z 40 PD."
            ],
            [
              "Wielki Mistrz",
              "Wskrzesza 1 Zombie z 40 PD, by służył rzucającemu. Jeśli w zasięgu dowodzenia znajduje się Mroczny Portal, wskrzeszany jest Zombie z 80 PD."
            ]
          ],
          "alias": "Wskrzeszenie Zombie"
        },
        {
          "id": "15",
          "name": "Trujący Obłok",
          "description": "Zatruwa wszystkich przeciwników w promieniu oddziaływania",
          "level": 1,
          "mana": 8,
          "modifier": 0,
          "effects": [
            [
              "Normalna",
              "Zatruwa wszystkie wrogie jednostki w zasięgu dowodzenia."
            ],
            [
              "Mistrz",
              "Zatruwa wszystkie wrogie jednostki w podwójnym zasięgu dowodzenia."
            ],
            [
              "Wielki Mistrz",
              "Zatruwa wszystkie wrogie jednostki w potrójnym zasięgu dowodzenia."
            ]
          ]
        },
        {
          "id": "16",
          "name": "Mroczny Portal",
          "description": "Przywołuje Mroczny Portal do pomocy przy wskrzeszaniu nieumarłych",
          "level": 1,
          "mana": 5,
          "modifier": 2,
          "effects": [
            [
              "Normalna",
              "Przyzywa na 1 minutę Mroczny Portal, który ułatwia wskrzeszanie Nieumarłych."
            ],
            [
              "Mistrz",
              "Przyzywa na 2 minuty Mroczny Portal, który ułatwia wskrzeszanie Nieumarłych."
            ],
            [
              "Wielki Mistrz",
              "Przyzywa na 3 minuty Mroczny Portal, który ułatwia wskrzeszanie Nieumarłych."
            ]
          ]
        },
        {
          "id": "17",
          "name": "Wskrzeszenie Monstrum",
          "description": "Wskrzesza monstra, aby służyły rzucającemu zaklęcie",
          "level": 2,
          "mana": 15,
          "modifier": 0,
          "effects": [
            [
              "Normalna",
              "Wskrzesza 1 Monstrum, by służyło rzucającemu. Jeśli w zasięgu dowodzenia znajduje się Mroczny Portal, wskrzeszane jest Monstrum z 20 PD."
            ],
            [
              "Mistrz",
              "Wskrzesza 1 Monstrum z 20 PD, by służyło rzucającemu. Jeśli w zasięgu dowodzenia znajduje się Mroczny Portal, wskrzeszane jest Monstrum z 40 PD."
            ],
            [
              "Wielki Mistrz",
              "Wskrzesza 1 Monstrum z 40 PD, by służyło rzucającemu. Jeśli w zasięgu dowodzenia znajduje się Mroczny Portal, wskrzeszane jest Monstrum z 80 PD."
            ]
          ]
        },
        {
          "id": "18",
          "name": "Wampiryzm",
          "description": "Dotknięte nim jednostki wysysają przeciwnikowi punkty Zdrowia",
          "level": 2,
          "mana": 30,
          "modifier": -2,
          "effects": [
            [
              "Normalna",
              "Rzuca zaklęcie Wampiryzmu 1 poziomu na wszystkie jednostki w zasięgu dowodzenia na okres 1 minuty. Dzięki temu wszystkie jednostki odzyskują 1 punkt zdrowia za każde 4 zadane punkty obrażeń."
            ],
            [
              "Mistrz",
              "Rzuca zaklęcie Wampiryzmu 2 poziomu na wszystkie jednostki w zasięgu dowodzenia na okres 1 minuty. Dzięki temu wszystkie jednostki odzyskują 1 punkt zdrowia za każde 3 zadane punkty obrażeń."
            ],
            [
              "Wielki Mistrz",
              "Rzuca zaklęcie Wampiryzmu 3 poziomu na wszystkie jednostki w zasięgu dowodzenia na okres 1 minuty. Dzięki temu wszystkie jednostki odzyskują 1 punkt zdrowia za każde 2 zadane punkty obrażeń."
            ]
          ]
        },
        {
          "id": "19",
          "name": "Mroczna Burza",
          "description": "Zmienia dzień w noc i zsyła deszcz",
          "level": 2,
          "mana": 18,
          "modifier": -1,
          "effects": [
            [
              "Normalna",
              "Wywołuje deszcz i zamienia dzień w noc."
            ],
            [
              "Mistrz",
              "Wywołuje deszcz i zamienia dzień w noc."
            ],
            [
              "Wielki Mistrz",
              "Wywołuje deszcz i zamienia dzień w noc."
            ]
          ]
        },
        {
          "id": "20",
          "name": "Wezwanie Zmarłych",
          "description": "Zamienia stosy kości w nieumarłych",
          "level": 3,
          "mana": 30,
          "modifier": -1,
          "effects": [
            [
              "Normalna",
              "Pozwala wskrzesić wszystkie jednostki (własne i wroga) w zasięgu dowodzenia i uczynić z nich Szkielety. Nie posiadają one jednak zdobytych przed śmiercią medali."
            ],
            [
              "Mistrz",
              "Pozwala wskrzesić wszystkie jednostki (własne i wroga) w zasięgu dowodzenia i uczynić z nich Szkielety z 20 PD. Nie posiadają one jednak zdobytych przed śmiercią medali."
            ],
            [
              "Wielki Mistrz",
              "Pozwala wskrzesić wszystkie jednostki (własne i wroga) w zasięgu dowodzenia i uczynić z nich Szkielety z 40 PD. Nie posiadają one jednak zdobytych przed śmiercią medali."
            ]
          ]
        },
        {
          "id": "21",
          "name": "Lodowy Krąg",
          "description": "Grad lodu otacza rzucającego zaklęcie czyniąc duże szkody",
          "level": 3,
          "mana": 35,
          "modifier": -2,
          "effects": [
            [
              "Normalna",
              "Zadaje 80 punktów obrażeń wrogim jednostkom w promieniu 7 pól od rzucającego."
            ],
            [
              "Mistrz",
              "Zadaje 160 punktów obrażeń wrogim jednostkom w promieniu 7 pól od rzucającego."
            ],
            [
              "Wielki Mistrz",
              "Zadaje 320 punktów obrażeń wrogim jednostkom w promieniu 7 pól od rzucającego."
            ]
          ]
        },
        {
          "id": "22",
          "name": "Wskrzeszenie Czempiona",
          "description": "Wskrzesza nieumarłego władcę z jego grobu",
          "level": 4,
          "mana": 50,
          "modifier": -4,
          "effects": [
            [
              "Normalna",
              "Wskrzesza 1 silną jednostkę (do wyboru Wampir, Rycerz Zagłady, Licz lub Cień) z 40 PD, by służyła rzucającemu. Jeśli w zasięgu dowodzenia znajduje się Mroczny Portal, wskrzeszana jest 1 jednostka z 80 PD."
            ],
            [
              "Mistrz",
              "Wskrzesza 1 silną jednostkę (do wyboru Wampir, Rycerz Zagłady, Licz lub Cień) z 80 PD, by służyła rzucającemu. Jeśli w zasięgu dowodzenia znajduje się Mroczny Portal, wskrzeszana jest 1 jednostka z 160 PD."
            ],
            [
              "Wielki Mistrz",
              "Wskrzesza 1 silną jednostkę (do wyboru Wampir, Rycerz Zagłady, Licz lub Cień) ze 160 PD, by służyła rzucającemu. Jeśli w zasięgu dowodzenia znajduje się Mroczny Portal, wskrzeszana jest 1 jednostka z 320 PD."
            ]
          ]
        }
      ]
    },
    {
      "id": "Pyromancy",
      "name": "Zaklęcia Piromancji",
      "spells": [
        {
          "id": "23",
          "name": "Ognista Dłoń",
          "description": "Miota ogniste kule w przeciwników w zasięgu dowodzenia",
          "level": 1,
          "mana": 10,
          "modifier": 0,
          "effects": [
            [
              "Normalna",
              "Zadaje wszystkim wrogim jednostkom w zasięgu dowodzenia 20 punktów obrażeń od ognia."
            ],
            [
              "Mistrz",
              "Zadaje wszystkim wrogim jednostkom w zasięgu dowodzenia 30 punktów obrażeń od ognia."
            ],
            [
              "Wielki Mistrz",
              "Zadaje wszystkim wrogim jednostkom w zasięgu dowodzenia 40 punktów obrażeń od ognia."
            ]
          ]
        },
        {
          "id": "24",
          "name": "Płomień Duszy",
          "description": "Zwiększa PD u pobliskich żołnierzy",
          "level": 1,
          "mana": 6,
          "modifier": 0,
          "effects": [
            [
              "Normalna",
              "Daje 10 PD własnym jednostkom (maksymalnie 10 PD) w zasięgu dowodzenia."
            ],
            [
              "Mistrz",
              "Daje 15 PD własnym jednostkom (maksymalnie 20 PD) w zasięgu dowodzenia."
            ],
            [
              "Wielki Mistrz",
              "Daje 20 PD własnym jednostkom (maksymalnie 30 PD) w zasięgu dowodzenia."
            ]
          ]
        },
        {
          "id": "25",
          "name": "Wypalanie",
          "description": "Uzdrawia jednostki w zasięgu dowodzenia",
          "level": 1,
          "mana": 8,
          "modifier": 0,
          "effects": [
            [
              "Normalna",
              "Przywraca rzucającemu 20 punktów zdrowia."
            ],
            [
              "Mistrz",
              "Przywraca rzucającemu 50 punktów zdrowia."
            ],
            [
              "Wielki Mistrz",
              "Przywraca rzucającemu 200 punktów zdrowia."
            ]
          ]
        },
        {
          "id": "26",
          "name": "Odporność na Ogień",
          "description": "Uodparnia pobliskie jednostki na ogniste ataki",
          "level": 1,
          "mana": 7,
          "modifier": 0,
          "effects": [
            [
              "Normalna",
              "Daje wszystkim własnym jednostkom w zasięgu dowodzenia Odporność na ogień na okres 1 minuty."
            ],
            [
              "Mistrz",
              "Daje wszystkim własnym jednostkom w zasięgu dowodzenia Odporność na ogień na okres 2 minut."
            ],
            [
              "Wielki Mistrz",
              "Daje wszystkim własnym jednostkom w zasięgu dowodzenia Odporność na ogień na okres 3 minut."
            ]
          ]
        },
        {
          "id": "27",
          "name": "Ognisty Krąg",
          "description": "Przyzywa mały, ale bardzo groźny krąg ognia",
          "level": 2,
          "mana": 30,
          "modifier": -2,
          "effects": [
            [
              "Normalna",
              "Zadaje 60 punktów obrażeń wrogim jednostkom w promieniu 6 pól od rzucającego."
            ],
            [
              "Mistrz",
              "Zadaje 120 punktów obrażeń wrogim jednostkom w promieniu 6 pól od rzucającego."
            ],
            [
              "Wielki Mistrz",
              "Zadaje 240 punktów obrażeń wrogim jednostkom w promieniu 6 pól od rzucającego."
            ]
          ]
        },
        {
          "id": "28",
          "name": "Ognisty Oddech",
          "description": "Pozwala pobliskim jednostkom (ale nie rzucającemu zaklęcie) na ognisty atak o dużym zasięgu",
          "level": 2,
          "mana": 30,
          "modifier": -2,
          "effects": [
            [
              "Normalna",
              "Daje wszystkim własnym jednostkom w zasięgu dowodzenia (z wyjątkiem rzucającego) możliwość atakowania ognistymi pociskami, które zadają 20 punktów obrażeń (zasięg 5) - przez 1 minutę."
            ],
            [
              "Mistrz",
              "Daje wszystkim własnym jednostkom w zasięgu dowodzenia (z wyjątkiem rzucającego) możliwość atakowania ognistymi pociskami, które zadają 25 punktów obrażeń (zasięg 5) - przez 2 minuty."
            ],
            [
              "Wielki Mistrz",
              "Daje wszystkim własnym jednostkom w zasięgu dowodzenia (z wyjątkiem rzucającego) możliwość atakowania ognistymi pociskami, które zadają 30 punktów obrażeń (zasięg 8) - przez 2 minuty."
            ]
          ]
        },
        {
          "id": "29",
          "name": "Berserker",
          "description": "Jednostki wpadają w szał, dzięki czemu lepiej radzą sobie w walce",
          "level": 2,
          "mana": 15,
          "modifier": -1,
          "effects": [
            [
              "Normalna",
              "Rzuca zaklęcie Żywa Pochodnia na wszystkie własne jednostki (oprócz machin oblężniczych) w zasięgu dowodzenia, zwiększając ich umiejętności Walki o 6 i Szybkość o 4 - na okres 3 minut."
            ],
            [
              "Mistrz",
              "Rzuca zaklęcie Żywa Pochodnia na wszystkie własne jednostki (oprócz machin oblężniczych) w zasięgu dowodzenia, zwiększając ich umiejętności Walki o 8 i Szybkość o 5 - na okres 3 minut."
            ],
            [
              "Wielki Mistrz",
              "Rzuca zaklęcie Żywa Pochodnia na wszystkie własne jednostki (oprócz machin oblężniczych) w zasięgu dowodzenia, zwiększając ich umiejętności Walki o 10 i Szybkość o 6 - na okres 3 minut."
            ]
          ]
        },
        {
          "id": "30",
          "name": "Słup Ognia",
          "description": "Przyzywa słup ognia, który atakuje poszczególne jednostki przeciwnika",
          "level": 3,
          "mana": 40,
          "modifier": -3,
          "effects": [
            [
              "Normalna",
              "Zadaje 120 punktów obrażeń wrogim jednostkom w promieniu 3 pól od rzucającego."
            ],
            [
              "Mistrz",
              "Zadaje 240 punktów obrażeń wrogim jednostkom w promieniu 3 pól od rzucającego."
            ],
            [
              "Wielki Mistrz",
              "Zadaje 480 punktów obrażeń wrogim jednostkom w promieniu 3 pól od rzucającego."
            ]
          ]
        },
        {
          "id": "31",
          "name": "Żywiołak Ognia",
          "description": "Przyzywa Żywiołaka Ognia, aby służył rzucającemu zaklęcie",
          "level": 3,
          "mana": 40,
          "modifier": -4,
          "effects": [
            [
              "Normalna",
              "Przyzywa 1 Żywiołaka Ognia, by służył rzucającemu."
            ],
            [
              "Mistrz",
              "Przyzywa 1 Żywiołaka Ognia z 40 PD, by służył rzucającemu."
            ],
            [
              "Wielki Mistrz",
              "Przyzywa 1 Żywiołaka Ognia z 80 PD, by służył rzucającemu."
            ]
          ]
        },
        {
          "id": "32",
          "name": "Armagedon",
          "description": "Niszczy jednostki i budynki na dużym obszarze",
          "level": 4,
          "mana": 75,
          "modifier": -10,
          "effects": [
            [
              "Normalna",
              "Zadaje 100 punktów obrażeń od ognia wszystkim jednostkom i budynkom nieprzyjaciela w zasięgu dowodzenia."
            ],
            [
              "Mistrz",
              "Zadaje 200 punktów obrażeń od ognia wszystkim jednostkom i budynkom nieprzyjaciela w zasięgu dowodzenia."
            ],
            [
              "Wielki Mistrz",
              "Zadaje 350 punktów obrażeń od ognia wszystkim jednostkom i budynkom nieprzyjaciela w zasięgu dowodzenia."
            ]
          ]
        }
      ]
    },
    {
      "id": "Nature",
      "name": "Zaklęcia Natury",
      "spells": [
        {
          "id": "33",
          "name": "Przyzywanie Duszka",
          "description": "Przyzywa duszka, aby służył rzucającemu zaklęcie",
          "level": 1,
          "mana": 10,
          "modifier": -1,
          "effects": [
            [
              "Normalna",
              "Przyzywa 1 Duszka, by służył rzucającemu."
            ],
            [
              "Mistrz",
              "Przyzywa 1 Duszka z 10 PD, by służył rzucającemu."
            ],
            [
              "Wielki Mistrz",
              "Przyzywa 1 Duszka z 20 PD, by służył rzucającemu."
            ]
          ],
          "alias": "Przyzwanie Duszka"
        },
        {
          "id": "34",
          "name": "Magiczna Jagoda",
          "description": "Uzdrawia rzucającego zaklęcie i niektórych jego żołnierzy",
          "level": 1,
          "mana": 12,
          "modifier": 0,
          "effects": [
            [
              "Normalna",
              "Przywraca rzucającemu 50 punktów zdrowia. Działa tylko na istoty śmiertelne, nie dotyczy więc Nieumarłych, Demonów i Machin Oblężniczych."
            ],
            [
              "Mistrz",
              "Przywraca wszystkim jednostkom w zasięgu dowodzenia 50 punktów zdrowia. Działa tylko na istoty śmiertelne, nie dotyczy więc Nieumarłych, Demonów i Machin Oblężniczych."
            ],
            [
              "Wielki Mistrz",
              "Przywraca wszystkim jednostkom w zasięgu dowodzenia 100 punktów zdrowia oraz leczy skutki działania zarazy i trucizny. Działa tylko na istoty śmiertelne, nie dotyczy więc Nieumarłych, Demonów i Machin Oblężniczych."
            ]
          ]
        },
        {
          "id": "35",
          "name": "Spętanie",
          "description": "Spowalnia przeciwników w pobliżu rzucającego zaklęcie",
          "level": 1,
          "mana": 8,
          "modifier": 0,
          "effects": [
            [
              "Normalna",
              "Zmniejsza Szybkość wszystkich wrogich jednostek naziemnych w zasięgu dowodzenia o 4 na okres 1 minuty."
            ],
            [
              "Mistrz",
              "Zmniejsza Szybkość wszystkich wrogich jednostek naziemnych w zasięgu dowodzenia o 6 na okres 1 minuty."
            ],
            [
              "Wielki Mistrz",
              "Zmniejsza Szybkość wszystkich wrogich jednostek naziemnych w zasięgu dowodzenia o 8 na okres 2 minut."
            ]
          ]
        },
        {
          "id": "36",
          "name": "Magiczny Kostur",
          "description": "Wyczarowuje magiczną maczugę dla rzucającego zaklęcie",
          "level": 1,
          "mana": 8,
          "modifier": 0,
          "effects": [
            [
              "Normalna",
              "Przyzywa magiczny kostur, który daje premię +3 do Walki rzucającego, działającą przez 2 minuty."
            ],
            [
              "Mistrz",
              "Przyzywa magiczny kostur, który daje premię 6 do Walki rzucającego, działającą przez 2 minuty."
            ],
            [
              "Wielki Mistrz",
              "Przyzywa magiczny kostur, który daje premię 10 do Walki rzucającego, działającą przez 2 minuty."
            ]
          ]
        },
        {
          "id": "37",
          "name": "Przyzwij Jednorożca",
          "description": "Przyzywa jednorożca, aby służył rzucającemu zaklęcie",
          "level": 2,
          "mana": 20,
          "modifier": -2,
          "effects": [
            [
              "Normalna",
              "Przyzywa 1 Jednorożca, by służył rzucającemu."
            ],
            [
              "Mistrz",
              "Przyzywa 1 Jednorożca z 20 PD, by służył rzucającemu."
            ],
            [
              "Wielki Mistrz",
              "Przyzywa 1 Jednorożca z 40 PD, by służył rzucającemu."
            ]
          ],
          "alias": "Przyzwanie Jednorożca"
        },
        {
          "id": "38",
          "name": "Cierniowy Mur",
          "description": "Tworzy ciernisty mur",
          "level": 2,
          "mana": 4,
          "modifier": 0,
          "effects": [
            [
              "Normalna",
              "Przyzywa 1 ciernisty krzew, który przez 10 minut będzie strzec terytorium gracza."
            ],
            [
              "Mistrz",
              "Przyzywa 1 ciernisty krzew, który przez 20 minut będzie strzec terytorium gracza."
            ],
            [
              "Wielki Mistrz",
              "Przyzywa 1 ciernisty krzew, który przez 30 minut będzie strzec terytorium gracza."
            ]
          ]
        },
        {
          "id": "39",
          "name": "Wezwanie Błyskawicy",
          "description": "Sprowadza błyskawicę na pobliskich żołnierzy przeciwnika",
          "level": 2,
          "mana": 35,
          "modifier": -1,
          "effects": [
            [
              "Normalna",
              "Przyzywa błyskawicę, która zadaje 40 punktów obrażeń wszystkim wrogim jednostkom w zasięgu dowodzenia."
            ],
            [
              "Mistrz",
              "Przyzywa błyskawicę, która zadaje 60 punktów obrażeń wszystkim wrogim jednostkom w zasięgu dowodzenia."
            ],
            [
              "Wielki Mistrz",
              "Przyzywa błyskawicę, która zadaje 120 punktów obrażeń wszystkim wrogim jednostkom w zasięgu dowodzenia."
            ]
          ]
        },
        {
          "id": "40",
          "name": "Przyzwij Treanta",
          "description": "Przyzywa Treanta, aby służył rzucającemu zaklęcie",
          "level": 3,
          "mana": 40,
          "modifier": -4,
          "effects": [
            [
              "Normalna",
              "Przyzywa 1 Treanta, by służył rzucającemu."
            ],
            [
              "Mistrz",
              "Przyzywa 1 Treanta z 20 PD, by służył rzucającemu."
            ],
            [
              "Wielki Mistrz",
              "Przyzywa 1 Treanta z 40 PD, by służył rzucającemu."
            ]
          ],
          "alias": "Przyzwanie Treanta"
        },
        {
          "id": "41",
          "name": "Zmiana Pogody",
          "description": "Pozwala rzucającemu zaklęcie zmieniać porę dnia i pogodę",
          "level": 3,
          "mana": 25,
          "modifier": 0,
          "effects": [
            [
              "Normalna",
              "Umożliwia rzucającemu zamianę nocy w dzień oraz ładnej pogody w deszczową (i odwrotnie)."
            ],
            [
              "Mistrz",
              "Umożliwia rzucającemu zamianę nocy w dzień oraz ładnej pogody w deszczową (i odwrotnie)."
            ],
            [
              "Wielki Mistrz",
              "Umożliwia rzucającemu zamianę nocy w dzień oraz ładnej pogody w deszczową (i odwrotnie)."
            ]
          ]
        },
        {
          "id": "42",
          "name": "Żywiołactwo",
          "description": "Pozwala przyzwać jednego z czterech Żywiołaków",
          "level": 4,
          "mana": 50,
          "modifier": -5,
          "effects": [
            [
              "Normalna",
              "Przyzywa 1 wybranego Żywiołaka, by służył rzucającemu."
            ],
            [
              "Mistrz",
              "Przyzywa 1 wybranego Żywiołaka z 80 PD, by służył rzucającemu."
            ],
            [
              "Wielki Mistrz",
              "Przyzywa 1 wybranego Żywiołaka z 160 PD, by służył rzucającemu."
            ]
          ]
        }
      ]
    },
    {
      "id": "Alchemy",
      "name": "Zaklęcia Alchemii",
      "spells": [
        {
          "id": "43",
          "name": "Mniejszy Przedmiot",
          "description": "Tworzy mniejszy przedmiot",
          "level": 1,
          "mana": 12,
          "modifier": 0,
          "effects": [
            [
              "Normalna",
              "Tworzy na użytek rzucającego magiczny przedmiot z całkowitą premią +1."
            ],
            [
              "Poziom",
              "Tworzy na użytek rzucającego nieco lepszy magiczny przedmiot z całkowitą premią +2."
            ],
            [
              "Wielki Mistrz",
              "Tworzy na użytek rzucającego lepszy magiczny przedmiot z całkowitą premią +3."
            ]
          ]
        },
        {
          "id": "44",
          "name": "Transmutacja",
          "description": "Przekształca jeden surowiec w inny",
          "level": 1,
          "mana": 15,
          "modifier": 0,
          "effects": [
            [
              "Normalna",
              "Wymienia zasoby jednego rodzaju na inne (jak Handel) przy przeliczniku 50 %."
            ],
            [
              "Mistrz",
              "Wymienia zasoby jednego rodzaju na inne (jak Handel) przy przeliczniku 70 %."
            ],
            [
              "Wielki Mistrz",
              "Wymienia zasoby jednego rodzaju na inne (jak Handel) przy przeliczniku 90 %."
            ]
          ]
        },
        {
          "id": "45",
          "name": "Urok",
          "description": "Zwiększa umiejętność Targowania się rzucającego zaklęcie",
          "level": 1,
          "mana": 6,
          "modifier": 0,
          "effects": [
            [
              "Normalna",
              "Daje premię +2 do Handlu rzucającego - działa przez 2 minuty."
            ],
            [
              "Mistrz",
              "Daje premię +4 do Handlu rzucającego - działa przez 2 minuty."
            ],
            [
              "Wielki Mistrz",
              "Daje premię +6 do Handlu rzucającego - działa przez 3 minuty."
            ]
          ]
        },
        {
          "id": "46",
          "name": "Kamienny Golem",
          "description": "Przyzywa Kamiennego Golema, aby służył rzucającemu zaklęcie",
          "level": 1,
          "mana": 14,
          "modifier": -1,
          "effects": [
            [
              "Normalna",
              "Przyzywa 1 Kamiennego Golema, by służył rzucającemu."
            ],
            [
              "Mistrz",
              "Przyzywa 1 Kamiennego Golema z 10 PD, by służył rzucającemu."
            ],
            [
              "Wielki Mistrz",
              "Przyzywa 1 Kamiennego Golema z 20 PD, by służył rzucającemu."
            ]
          ]
        },
        {
          "id": "47",
          "name": "Pomniejszy Przedmiot",
          "description": "Tworzy pomniejszy przedmiot",
          "level": 2,
          "mana": 24,
          "modifier": -1,
          "effects": [
            [
              "Normalna",
              "Tworzy na użytek rzucającego dobry magiczny przedmiot z całkowitą premią +3."
            ],
            [
              "Mistrz",
              "Tworzy na użytek rzucającego nieco lepszy magiczny przedmiot z całkowitą premią +4."
            ],
            [
              "Wielki Mistrz",
              "Tworzy na użytek rzucającego lepszy magiczny przedmiot z całkowitą premią +5."
            ]
          ]
        },
        {
          "id": "48",
          "name": "Zdobycie",
          "description": "Natychmiast przejmuje wszystkie budynki w pobliżu rzucającego zaklęcie",
          "level": 2,
          "mana": 22,
          "modifier": -6,
          "effects": [
            [
              "Normalna",
              "Powoduje natychmiastowe przejęcie wszystkich kopalni w promieniu 5 pól od rzucającego."
            ],
            [
              "Mistrz",
              "Powoduje natychmiastowe przejęcie wszystkich kopalni w promieniu 7 pól od rzucającego."
            ],
            [
              "Wielki Mistrz",
              "Powoduje natychmiastowe przejęcie wszystkich kopalni w promieniu 10 pól od rzucającego."
            ]
          ]
        },
        {
          "id": "49",
          "name": "Przyzwanie Strażnika",
          "description": "Przyzywa Posąg Strażnika, aby strzegł twoich ziem",
          "level": 2,
          "mana": 24,
          "modifier": -1,
          "effects": [
            [
              "Normalna",
              "Przyzywa Glinianego Strażnika, który przez 10 minut będzie strzegł terytorium gracza."
            ],
            [
              "Mistrz",
              "Przyzywa Kamiennego Strażnika, który przez 12 minut będzie strzegł terytorium gracza."
            ],
            [
              "Wielki Mistrz",
              "Przyzywa Żelaznego Strażnika, który przez 15 minut będzie strzegł terytorium gracza."
            ]
          ]
        },
        {
          "id": "50",
          "name": "Większy Przedmiot",
          "description": "Tworzy większy przedmiot",
          "level": 3,
          "mana": 40,
          "modifier": -4,
          "effects": [
            [
              "Normalna",
              "Tworzy na użytek rzucającego bardzo dobry magiczny przedmiot z całkowitą premią +5."
            ],
            [
              "Mistrz",
              "Tworzy na użytek rzucającego nieco lepszy magiczny przedmiot z całkowitą premią +6."
            ],
            [
              "Wielki Mistrz",
              "Tworzy na użytek rzucającego lepszy magiczny przedmiot z całkowitą premią +7."
            ]
          ]
        },
        {
          "id": "51",
          "name": "Brązowy Golem",
          "description": "Przyzywa Brązowego Golema, aby służył rzucającemu zaklęcie",
          "level": 3,
          "mana": 36,
          "modifier": -4,
          "effects": [
            [
              "Normalna",
              "Przyzywa 1 Brązowego Golema, by służył rzucającemu."
            ],
            [
              "Mistrz",
              "Przyzywa 1 Brązowego Golema z 10 PD, by służył rzucającemu."
            ],
            [
              "Wielki Mistrz",
              "Przyzywa 1 Brązowego Golema z 20 PD, by służył rzucającemu."
            ]
          ]
        },
        {
          "id": "52",
          "name": "Stworzenie Artefaktu",
          "description": "Tworzy potężny przedmiot do wykorzystania przez rzucającego zaklęcie",
          "level": 4,
          "mana": 70,
          "modifier": -6,
          "effects": [
            [
              "Normalna",
              "Tworzy na użytek rzucającego potężny magiczny przedmiot z całkowitą premią +7."
            ],
            [
              "Mistrz",
              "Tworzy na użytek rzucającego nieco lepszy magiczny przedmiot z całkowitą premią +8."
            ],
            [
              "Wielki Mistrz",
              "Tworzy na użytek rzucającego lepszy magiczny przedmiot z całkowitą premią +9."
            ]
          ]
        }
      ]
    },
    {
      "id": "Summoning",
      "name": "Zaklęcia Przyzywania",
      "spells": [
        {
          "id": "53",
          "name": "Przyzwanie Kwazyta",
          "description": "Przyzywa Kwazyty, aby służyły rzucającemu zaklęcie",
          "level": 1,
          "mana": 10,
          "modifier": 0,
          "effects": [
            [
              "Normalna",
              "Przyzywa 1 Kwazyta, by służył rzucającemu. Jeśli w zasięgu dowodzenia znajduje się Krąg Mocy, przyzywane są 2 Kwazyty z 10 PD."
            ],
            [
              "Mistrz",
              "Przyzywa 2 Kwazyty z 10 PD, by służyły rzucającemu. Jeśli w zasięgu dowodzenia znajduje się Krąg Mocy, przyzywane są 3 Kwazyty z 20 PD."
            ],
            [
              "Wielki Mistrz",
              "Przyzywa 3 Kwazyty z 20 PD, by służyły rzucającemu. Jeśli w zasięgu dowodzenia znajduje się Krąg Mocy, przyzywane są 4 Kwazyty z 40 PD."
            ]
          ]
        },
        {
          "id": "54",
          "name": "Krąg Mocy",
          "description": "Przyzywa krąg mocy, który pomaga w przyzywaniu",
          "level": 1,
          "mana": 4,
          "modifier": 1,
          "effects": [
            [
              "Normalna",
              "Wywołuje na 1 minutę Krąg Mocy, który ułatwia przyzywanie istot."
            ],
            [
              "Mistrz",
              "Wywołuje na 2 minuty Krąg Mocy, który ułatwia przyzywanie istot."
            ],
            [
              "Wielki Mistrz",
              "Wywołuje na 3 minuty Krąg Mocy, który ułatwia przyzywanie istot."
            ]
          ]
        },
        {
          "id": "55",
          "name": "Rumak-Fantom",
          "description": "Zmienia jednostki kawalerii w fantomy",
          "level": 1,
          "mana": 5,
          "modifier": 0,
          "effects": [
            [
              "Normalna",
              "Zamienia wszystkie jednostki kawalerii w zasięgu dowodzenia na 1 minutę w widma, zwiększając Szybkość o 2, Odporność o 2 i Zbroję o 1."
            ],
            [
              "Mistrz",
              "Zamienia wszystkie jednostki kawalerii w zasięgu dowodzenia na 2 minuty w widma, zwiększając Szybkość o 3, Odporność o 4 i Zbroję o 2."
            ],
            [
              "Wielki Mistrz",
              "Zamienia wszystkie jednostki kawalerii w zasięgu dowodzenia na 2 minuty w widma, zwiększając Szybkość o 4, Odporność o 6 i Zbroję o 3."
            ]
          ]
        },
        {
          "id": "56",
          "name": "Mgnienie",
          "description": "Rzucający zaklęcie pojawia się w przypadkowych miejscach w okolicy",
          "level": 1,
          "mana": 3,
          "modifier": 0,
          "effects": [
            [
              "Normalna",
              "Przenosi rzucającego w niezbyt oddalone, losowe miejsce."
            ],
            [
              "Mistrz",
              "Przenosi rzucającego w niezbyt oddalone, losowe miejsce."
            ],
            [
              "Wielki Mistrz",
              "Przenosi rzucającego w niezbyt oddalone, losowe miejsce."
            ]
          ]
        },
        {
          "id": "57",
          "name": "Przyzwanie Diablika",
          "description": "Przyzywa Diablika, aby służył rzucającemu zaklęcie",
          "level": 2,
          "mana": 14,
          "modifier": 0,
          "effects": [
            [
              "Normalna",
              "Przyzywa 1 Diablika, by służył rzucającemu. Jeśli w zasięgu dowodzenia znajduje się Krąg Mocy, przyzywany jest 1 Diablik z 20 PD."
            ],
            [
              "Mistrz",
              "Przyzywa 1 Diablika z 20 PD, by służył rzucającemu. Jeśli w zasięgu dowodzenia znajduje się Krąg Mocy, przyzywany jest 1 Diablik z 40 PD."
            ],
            [
              "Wielki Mistrz",
              "Przyzywa 1 Diablika z 40 PD, by służył rzucającemu. Jeśli w zasięgu dowodzenia znajduje się Krąg Mocy, przyzywany jest 1 Diablik z 80 PD."
            ]
          ]
        },
        {
          "id": "58",
          "name": "Oko Oros",
          "description": "Tworzy latające oko, przydatne do celów zwiadowczych",
          "level": 2,
          "mana": 12,
          "modifier": 0,
          "effects": [
            [
              "Normalna",
              "Tworzy 1 unoszące się w powietrzu oko, które służy rzucającemu przez 60 sekund. Jeśli w zasięgu dowodzenia znajduje się Krąg Mocy, tworzonych jest dwoje oczu z 20 PD."
            ],
            [
              "Mistrz",
              "Tworzy dwoje unoszących się w powietrzu oczu, które służą rzucającemu przez 90 sekund. Jeśli w zasięgu dowodzenia znajduje się Krąg Mocy, tworzonych jest troje oczu z 40 PD."
            ],
            [
              "Wielki Mistrz",
              "Tworzy troje unoszących się w powietrzu oczu, które służą rzucającemu przez 120 sekund. Jeśli w zasięgu dowodzenia znajduje się Krąg Mocy, tworzonych jest czworo oczu z 80 PD."
            ]
          ]
        },
        {
          "id": "59",
          "name": "Portal Powrotny",
          "description": "Odsyła rzucającego zaklęcie do pozycji wyjściowej",
          "level": 2,
          "mana": 20,
          "modifier": 0,
          "effects": [
            [
              "Normalna",
              "Przenosi rzucającego w położenie początkowe."
            ],
            [
              "Mistrz",
              "Przenosi rzucającego w położenie początkowe."
            ],
            [
              "Wielki Mistrz",
              "Przenosi rzucającego w położenie początkowe."
            ]
          ]
        },
        {
          "id": "60",
          "name": "Żniwo Dusz",
          "description": "Przyzywa Sukkubusy, aby służyły rzucającemu zaklęcie",
          "level": 3,
          "mana": 35,
          "modifier": -4,
          "effects": [
            [
              "Normalna",
              "Przyzywa 1 Sukkubusa z 20 PD, by służył rzucającemu. Jeśli w zasięgu dowodzenia znajduje się Krąg Mocy, przyzywane są 2 Sukkubusy z 40 PD."
            ],
            [
              "Mistrz",
              "Przyzywa 2 Sukkubusy z 40 PD, by służyły rzucającemu. Jeśli w zasięgu dowodzenia znajduje się Krąg Mocy, przyzywane są 3 Sukkubusy z 80 PD."
            ],
            [
              "Wielki Mistrz",
              "Przyzywa 3 Sukkubusy z 80 PD, by służyły rzucającemu. Jeśli w zasięgu dowodzenia znajduje się Krąg Mocy, przyzywane są 4 Sukkubusy z 160 PD."
            ]
          ]
        },
        {
          "id": "61",
          "name": "Wygnanie",
          "description": "Wygania wszelkie nadnaturalne stworzenia w pobliżu rzucającego zaklęcie",
          "level": 3,
          "mana": 30,
          "modifier": -4,
          "effects": [
            [
              "Normalna",
              "Odpędza wszystkie jednostki z innego wymiaru poziomu 1-2, znajdujące się w zasięgu dowodzenia."
            ],
            [
              "Mistrz",
              "Odpędza wszystkie jednostki z innego wymiaru poziomu 1-4, znajdujące się w zasięgu dowodzenia."
            ],
            [
              "Wielki Mistrz",
              "Odpędza wszystkie jednostki z innego wymiaru dowolnego poziomu, znajdujące się w zasięgu dowodzenia."
            ]
          ]
        },
        {
          "id": "62",
          "name": "Wrota Demonów",
          "description": "Przyzywa demona, aby służył rzucającemu zaklęcie",
          "level": 4,
          "mana": 55,
          "modifier": -8,
          "effects": [
            [
              "Normalna",
              "Przyzywa 1 Demona z 40 PD, by służył rzucającemu. Jeśli w zasięgu dowodzenia znajduje się Krąg Mocy, przyzywany jest 1 Demon z 80 PD."
            ],
            [
              "Mistrz",
              "Przyzywa 1 Demona z 80 PD, by służył rzucającemu. Jeśli w zasięgu dowodzenia znajduje się Krąg Mocy, przyzywany jest 1 Demon z 160 PD."
            ],
            [
              "Wielki Mistrz",
              "Przyzywa 1 Demona z 160 PD, by służył rzucającemu. Jeśli w zasięgu dowodzenia znajduje się Krąg Mocy, przyzywany jest 1 Demon z 320 PD."
            ]
          ]
        }
      ]
    },
    {
      "id": "Illusion",
      "name": "Zaklęcia Iluzji",
      "spells": [
        {
          "id": "63",
          "name": "Cień",
          "description": "Zmienia rzucającego zaklęcie w eteryczną istotę",
          "level": 1,
          "mana": 8,
          "modifier": 0,
          "effects": [
            [
              "Normalna",
              "Zamienia rzucającego na 1 minutę w widmową istotę, zwiększając Szybkość o 2, Odporność o 2 i Zbroję o 1."
            ],
            [
              "Mistrz",
              "Zamienia rzucającego na 2 minuty w widmową istotę, zwiększając Szybkość o 3, Odporność o 4 i Zbroję o 2."
            ],
            [
              "Wielki Mistrz",
              "Zamienia rzucającego na 2 minuty w widmową istotę, zwiększając Szybkość o 4, Odporność o 6 i Zbroję o 2."
            ]
          ]
        },
        {
          "id": "64",
          "name": "Strach",
          "description": "Na widok rzucającego zaklęcie przeciwników ogarnia strach",
          "level": 1,
          "mana": 6,
          "modifier": 0,
          "effects": [
            [
              "Normalna",
              "Wywołuje Trwogę u wszystkich wrogich jednostek w zasięgu dowodzenia."
            ],
            [
              "Mistrz",
              "Wywołuje Trwogę u wszystkich wrogich jednostek w zasięgu dowodzenia powiększonym o połowę."
            ],
            [
              "Wielki Mistrz",
              "Wywołuje Trwogę u wszystkich wrogich jednostek w podwójnym zasięgu dowodzenia."
            ]
          ]
        },
        {
          "id": "65",
          "name": "Światło/Mrok",
          "description": "Zmienia dzień w noc a noc w dzień",
          "level": 1,
          "mana": 5,
          "modifier": -1,
          "effects": [
            [
              "Normalna",
              "Zmienia dzień w noc, a noc w dzień."
            ],
            [
              "Mistrz",
              "Zmienia dzień w noc, a noc w dzień."
            ],
            [
              "Wielki Mistrz",
              "Zmienia dzień w noc, a noc w dzień."
            ]
          ]
        },
        {
          "id": "66",
          "name": "Respekt",
          "description": "Na widok rzucającego zaklęcie wszyscy przeciwnicy odczuwają ogromny respekt",
          "level": 1,
          "mana": 8,
          "modifier": -1,
          "effects": [
            [
              "Normalna",
              "Wywołuje Respekt u wszystkich wrogich jednostek w zasięgu dowodzenia."
            ],
            [
              "Mistrz",
              "Wywołuje Respekt u wszystkich wrogich jednostek w zasięgu dowodzenia powiększonym o połowę."
            ],
            [
              "Wielki Mistrz",
              "Wywołuje Respekt u wszystkich wrogich jednostek w podwójnym zasięgu dowodzenia."
            ]
          ]
        },
        {
          "id": "67",
          "name": "Upiorna Horda",
          "description": "Tworzy grupkę iluzyjnych wojowników",
          "level": 2,
          "mana": 14,
          "modifier": -2,
          "effects": [
            [
              "Normalna",
              "Tworzy złudzenie 4 jednostek piechoty, które służą rzucającemu przez 2 minuty."
            ],
            [
              "Mistrz",
              "Tworzy złudzenie 6 jednostek piechoty, które służą rzucającemu przez 3 minuty."
            ],
            [
              "Wielki Mistrz",
              "Tworzy złudzenie 8 jednostek piechoty, które służą rzucającemu przez 4 minuty."
            ]
          ]
        },
        {
          "id": "68",
          "name": "Smocza Trwoga",
          "description": "Tworzy iluzyjnego smoka, który sieje trwogę",
          "level": 2,
          "mana": 20,
          "modifier": -4,
          "effects": [
            [
              "Normalna",
              "Tworzy złudzenie 1 Smoka, który służy rzucającemu przez 2 minuty."
            ],
            [
              "Mistrz",
              "Tworzy złudzenie 1 Smoka, który służy rzucającemu przez 3 minuty."
            ],
            [
              "Wielki Mistrz",
              "Tworzy złudzenie 1 Smoka, który służy rzucającemu przez 4 minuty."
            ]
          ]
        },
        {
          "id": "69",
          "name": "Niewidzialność",
          "description": "Czyni rzucającego zaklęcie niewidzialnym (dopóki nie zaatakuje)",
          "level": 2,
          "mana": 30,
          "modifier": -4,
          "effects": [
            [
              "Normalna",
              "Sprawia, że rzucający staje się niewidzialny przez 1 minutę lub do czasu zaatakowania, przejęcia, rzucenia zaklęcia itp."
            ],
            [
              "Mistrz",
              "Sprawia, że rzucający staje się niewidzialny przez 2 minuty lub do czasu zaatakowania, przejęcia, rzucenia zaklęcia itp."
            ],
            [
              "Wielki Mistrz",
              "Sprawia, że rzucający staje się niewidzialny przez 3 minuty lub do czasu zaatakowania, przejęcia, rzucenia zaklęcia itp."
            ]
          ]
        },
        {
          "id": "70",
          "name": "Krzyk Cienia",
          "description": "Przyzywa Cień, aby służył rzucającemu zaklęcie",
          "level": 3,
          "mana": 30,
          "modifier": -3,
          "effects": [
            [
              "Normalna",
              "Przyzywa 1 Cień, by służył rzucającemu."
            ],
            [
              "Mistrz",
              "Przyzywa 1 Cień z 20 PD, by służył rzucającemu."
            ],
            [
              "Wielki Mistrz",
              "Przyzywa 1 Cień z 40 PD, by służył rzucającemu."
            ]
          ]
        },
        {
          "id": "71",
          "name": "Mutacja",
          "description": "Przeobraża jednostki przeciwnika w niegroźne zwierzęta",
          "level": 3,
          "mana": 50,
          "modifier": -4,
          "effects": [
            [
              "Normalna",
              "Zmienia wszystkie jednostki wroga w zasięgu dowodzenia w niegroźne zwierzęta (nie działa na bohaterów, Tytanów i machiny oblężnicze)."
            ],
            [
              "Mistrz",
              "Zmienia wszystkie jednostki wroga w zasięgu dowodzenia w niegroźne zwierzęta (nie działa na bohaterów, Tytanów i machiny oblężnicze)."
            ],
            [
              "Wielki Mistrz",
              "Zmienia wszystkie jednostki wroga w zasięgu dowodzenia w niegroźne zwierzęta (nie działa na bohaterów, Tytanów i machiny oblężnicze)."
            ]
          ]
        },
        {
          "id": "72",
          "name": "Transformacja",
          "description": "Przeobraża jednostkę w coś silniejszego",
          "level": 4,
          "mana": 70,
          "modifier": -8,
          "effects": [
            [
              "Normalna",
              "Losowo zamienia maksymalnie 5 własnych, małych lub średnich jednostek naziemnych w zasięgu dowodzenia w inne jednostki o podobnych rozmiarach."
            ],
            [
              "Mistrz",
              "Losowo zamienia maksymalnie 10 własnych, małych lub średnich jednostek naziemnych w zasięgu dowodzenia w lepsze jednostki o podobnych rozmiarach."
            ],
            [
              "Wielki Mistrz",
              "Losowo zamienia maksymalnie 15 własnych, małych lub średnich jednostek naziemnych w zasięgu dowodzenia w dużo lepsze jednostki o podobnych rozmiarach."
            ]
          ]
        }
      ]
    },
    {
      "id": "Rune",
      "name": "Zaklęcia Runów",
      "spells": [
        {
          "id": "73",
          "name": "Kamienna Skóra",
          "description": "Znacznie zwiększa odporność zbroi rzucającego zaklęcie na każdy atak",
          "level": 1,
          "mana": 12,
          "modifier": 0,
          "effects": [
            [
              "Normalna",
              "Daje premię +2 do Zbroi rzucającego, działającą przez 1 minutę."
            ],
            [
              "Mistrz",
              "Daje premię +3 do Zbroi rzucającego, działającą przez 2 minuty."
            ],
            [
              "Wielki Mistrz",
              "Daje premię +4 do Zbroi rzucającego, działającą przez 2 minuty."
            ]
          ]
        },
        {
          "id": "74",
          "name": "Klejnot Mądrości",
          "description": "Zwiększa szanse na rzucenie kolejnego zaklęcia",
          "level": 1,
          "mana": 4,
          "modifier": 0,
          "effects": [
            [
              "Normalna",
              "Zwiększa szansę powodzenia kolejnego zaklęcia o 20 %."
            ],
            [
              "Mistrz",
              "Zwiększa szansę powodzenia kolejnego zaklęcia o 30 %."
            ],
            [
              "Wielki Mistrz",
              "Zwiększa szansę powodzenia kolejnego zaklęcia o 40 %."
            ]
          ]
        },
        {
          "id": "75",
          "name": "Kopanie",
          "description": "Zmniejsza czas budowy wszystkich konstrukcji",
          "level": 1,
          "mana": 8,
          "modifier": 0,
          "effects": [
            [
              "Normalna",
              "Zmniejsza czas budowania o 25 % przez 2 minuty."
            ],
            [
              "Mistrz",
              "Zmniejsza czas budowania o 33 % przez 3 minuty."
            ],
            [
              "Wielki Mistrz",
              "Zmniejsza czas budowania o 50 % przez 4 minuty."
            ]
          ]
        },
        {
          "id": "76",
          "name": "Moc Ziemi",
          "description": "Naprawia budynki w zasięgu dowodzenia rzucającego zaklęcie",
          "level": 1,
          "mana": 12,
          "modifier": 0,
          "effects": [
            [
              "Normalna",
              "Przywraca 200 punktów wszystkim własnym budynkom w zasięgu dowodzenia."
            ],
            [
              "Mistrz",
              "Przywraca 400 punktów wszystkim własnym budynkom w zasięgu dowodzenia."
            ],
            [
              "Wielki Mistrz",
              "Przywraca 800 punktów wszystkim własnym budynkom w zasięgu dowodzenia."
            ]
          ]
        },
        {
          "id": "77",
          "name": "Odporność na Magię",
          "description": "Uodparnia rzucającego zaklęcie na szkody wywołane magią",
          "level": 2,
          "mana": 25,
          "modifier": -3,
          "effects": [
            [
              "Normalna",
              "Uodparnia rzucającego na działanie magii na 1 minutę."
            ],
            [
              "Mistrz",
              "Uodparnia rzucającego na działanie magii na 2 minuty."
            ],
            [
              "Wielki Mistrz",
              "Uodparnia rzucającego na działanie magii na 3 minuty."
            ]
          ]
        },
        {
          "id": "78",
          "name": "Kamienie Zagłady",
          "description": "Tworzy ogromne kamienie, które uderzają w pobliskich przeciwnków",
          "level": 2,
          "mana": 16,
          "modifier": 0,
          "effects": [
            [
              "Normalna",
              "Tworzy ogromne głazy, które zadają nieprzyjacielskim jednostkom i budynkom 30 punktów obrażeń miażdżonych."
            ],
            [
              "Mistrz",
              "Tworzy ogromne głazy, które zadają nieprzyjacielskim jednostkom i budynkom 50 punktów obrażeń miażdżonych."
            ],
            [
              "Wielki Mistrz",
              "Tworzy ogromne głazy, które zadają nieprzyjacielskim jednostkom i budynkom 80 punktów obrażeń miażdżonych."
            ]
          ]
        },
        {
          "id": "79",
          "name": "Przyzwanie Strażnika",
          "description": "Przyzywa Posąg Strażnika, aby strzegł twoich ziem",
          "level": 2,
          "mana": 24,
          "modifier": -3,
          "effects": [
            [
              "Normalna",
              "Przyzywa Glinianego Strażnika, który przez 10 minut będzie strzegł terytorium gracza."
            ],
            [
              "Mistrz",
              "Przyzywa Kamiennego Strażnika, który przez 12 minut będzie strzegł terytorium gracza."
            ],
            [
              "Wielki Mistrz",
              "Przyzywa Żelaznego Strażnika, który przez 15 minut będzie strzegł terytorium gracza."
            ]
          ]
        },
        {
          "id": "80",
          "name": "Odporność na Pociski",
          "description": "Uodparnia rzucającego zaklęcie na wszystkie pociski",
          "level": 3,
          "mana": 35,
          "modifier": -4,
          "effects": [
            [
              "Normalna",
              "Chroni rzucającego przed pociskami przez 1 minutę."
            ],
            [
              "Mistrz",
              "Chroni rzucającego przed pociskami przez 2 minuty."
            ],
            [
              "Wielki Mistrz",
              "Chroni rzucającego przed pociskami przez 3 minuty."
            ]
          ]
        },
        {
          "id": "81",
          "name": "Przedmiot Runiczny",
          "description": "Tworzy przedmiot w inwentarzu rzucającego zaklęcie",
          "level": 3,
          "mana": 40,
          "modifier": -4,
          "effects": [
            [
              "Normalna",
              "Tworzy na użytek rzucającego bardzo dobry magiczny przedmiot."
            ],
            [
              "Mistrz",
              "Tworzy na użytek rzucającego nieco lepszy magiczny przedmiot."
            ],
            [
              "Wielki Mistrz",
              "Tworzy na użytek rzucającego lepszy magiczny przedmiot."
            ]
          ]
        },
        {
          "id": "82",
          "name": "Wezwanie Kamienia",
          "description": "Przyzywa potężnego Żywiołaka Ziemi",
          "level": 4,
          "mana": 50,
          "modifier": -4,
          "effects": [
            [
              "Normalna",
              "Przyzywa 1 Żywiołaka Ziemi, by służył rzucającemu."
            ],
            [
              "Mistrz",
              "Przyzywa 1 Żywiołaka Ziemi z 40 PD, by służył rzucającemu."
            ],
            [
              "Wielki Mistrz",
              "Przyzywa 1 Żywiołaka Ziemi z 80 PD, by służył rzucającemu."
            ]
          ]
        }
      ]
    },
    {
      "id": "Ice",
      "name": "Zaklęcia Lodu",
      "spells": [
        {
          "id": "83",
          "name": "Lodowa Dłoń",
          "description": "Odłamki lodu strzelają w przeciwnika w zasięgu dowodzenia",
          "level": 1,
          "mana": 10,
          "modifier": 0,
          "effects": [
            [
              "Normalna",
              "Zadaje wszystkim wrogim jednostkom w zasięgu dowodzenia 20 punktów obrażeń."
            ],
            [
              "Mistrz",
              "Zadaje wszystkim wrogim jednostkom w zasięgu dowodzenia 30 punktów obrażeń."
            ],
            [
              "Wielki Mistrz",
              "Zadaje wszystkim wrogim jednostkom w zasięgu dowodzenia 40 punktów obrażeń."
            ]
          ]
        },
        {
          "id": "84",
          "name": "Burza",
          "description": "Zmienia ładną pogodę w burzę z piorunami",
          "level": 1,
          "mana": 8,
          "modifier": 0,
          "effects": [
            [
              "Normalna",
              "Zmienia pogodę, wywołując deszcz i pioruny."
            ],
            [
              "Mistrz",
              "Zmienia pogodę, wywołując deszcz i pioruny."
            ],
            [
              "Wielki Mistrz",
              "Zmienia pogodę, wywołując deszcz i pioruny."
            ]
          ]
        },
        {
          "id": "85",
          "name": "Lodowa Zbroja",
          "description": "Zwiększa wytrzymałość zbroi rzucającego zaklęcie",
          "level": 1,
          "mana": 14,
          "modifier": 0,
          "effects": [
            [
              "Normalna",
              "Daje premię +1 do Zbroi rzucającego, działającą przez 1 minutę."
            ],
            [
              "Mistrz",
              "Daje premię +2 do Zbroi rzucającego, działającą przez 2 minuty."
            ],
            [
              "Wielki Mistrz",
              "Daje premię +3 do Zbroi rzucającego, działającą przez 2 minuty."
            ]
          ]
        },
        {
          "id": "86",
          "name": "Spokój",
          "description": "Usuwa wszystkie skutki magii i psychologii u jednostek w pobliżu rzucającego zaklęcie",
          "level": 1,
          "mana": 10,
          "modifier": 0,
          "effects": [
            [
              "Normalna",
              "Uwalnia wszystkie jednostki w zasięgu dowodzenia (własne i wrogie) ze wszelkich skutków czarów i ataków psychologicznych (pozytywnych i negatywnych)."
            ],
            [
              "Mistrz",
              "Uwalnia wszystkie jednostki w podwójnym zasięgu dowodzenia (własne i wrogie) ze wszelkich skutków czarów i ataków psychologicznych (pozytywnych i negatywnych)."
            ],
            [
              "Wielki Mistrz",
              "Uwalnia wszystkie jednostki w potrójnym zasięgu dowodzenia (własne i wrogie) ze wszelkich skutków czarów i ataków psychologicznych (pozytywnych i negatywnych)."
            ]
          ]
        },
        {
          "id": "87",
          "name": "Lodowy Krąg",
          "description": "Grad lodu otacza rzucającego zaklęcie czyniąc spore szkody",
          "level": 2,
          "mana": 30,
          "modifier": -2,
          "effects": [
            [
              "Normalna",
              "Zadaje 80 punktów obrażeń wrogim jednostkom w promieniu 7 pól od rzucającego."
            ],
            [
              "Mistrz",
              "Zadaje 160 punktów obrażeń wrogim jednostkom w promieniu 7 pól od rzucającego."
            ],
            [
              "Wielki Mistrz",
              "Zadaje 320 punktów obrażeń wrogim jednostkom w promieniu 7 pól od rzucającego."
            ]
          ]
        },
        {
          "id": "88",
          "name": "Zamrożenie",
          "description": "Spowalnia jednostki przeciwnika",
          "level": 2,
          "mana": 25,
          "modifier": -2,
          "effects": [
            [
              "Normalna",
              "Zmniejsza Szybkość wszystkich wrogich jednostek w zasięgu dowodzenia o 6 na okres 1 minuty."
            ],
            [
              "Mistrz",
              "Zmniejsza Szybkość wszystkich wrogich jednostek w zasięgu dowodzenia o 8 na okres 1 minuty."
            ],
            [
              "Wielki Mistrz",
              "Zmniejsza Szybkość wszystkich wrogich jednostek w zasięgu dowodzenia o 10 na okres 2 minut."
            ]
          ]
        },
        {
          "id": "89",
          "name": "Ściana Lodu",
          "description": "Tworzy krótki odcinek lodowego muru",
          "level": 2,
          "mana": 4,
          "modifier": 0,
          "effects": [
            [
              "Normalna",
              "Przyzywa 1 Ścianę Lodu, która przez 10 minut będzie strzec terytorium gracza."
            ],
            [
              "Mistrz",
              "Przyzywa 1 Ścianę Lodu, która przez 20 minut będzie strzec terytorium gracza."
            ],
            [
              "Wielki Mistrz",
              "Przyzywa 1 Ścianę Lodu, która przez 30 minut będzie strzec terytorium gracza."
            ]
          ]
        },
        {
          "id": "90",
          "name": "Lodowa Kra",
          "description": "Rzucający zaklęcie zyskuje atak lodowych pocisków, które trafiają wielu przeciwników naraz",
          "level": 3,
          "mana": 30,
          "modifier": -3,
          "effects": [
            [
              "Normalna",
              "Umożliwia rzucającemu atakowanie wszystkich wrogich jednostek w promieniu 12 pól lodowymi pociskami, które zadają 40 punktów obrażeń i przebijają na wylot - działa przez 1 minutę."
            ],
            [
              "Mistrz",
              "Umożliwia rzucającemu atakowanie wszystkich wrogich jednostek w promieniu 12 pól lodowymi pociskami, które zadają 60 punktów obrażeń i przebijają na wylot - działa przez 1 minutę."
            ],
            [
              "Wielki Mistrz",
              "Umożliwia rzucającemu atakowanie wszystkich wrogich jednostek w promieniu 12 pól lodowymi pociskami, które zadają 60 punktów obrażeń i przebijają na wylot - działa przez 2 minuty."
            ]
          ]
        },
        {
          "id": "91",
          "name": "Zamrożenie Magii",
          "description": "Zatrzymuje regenerację Mana, ale zwiększa szanse stosowania Magii Lodu",
          "level": 3,
          "mana": 40,
          "modifier": -4,
          "effects": [
            [
              "Normalna",
              "Zatrzymuje regenerację Mana wszystkich jednostek na mapie, w tym rzucającego - działa przez 2 minuty. Wszystkie jednostki zdolne do rzucania zaklęć Lodu korzystają jednak w tym czasie z premii +6 do Zaklęć."
            ],
            [
              "Mistrz",
              "Zatrzymuje regenerację Mana wszystkich jednostek na mapie, w tym rzucającego - działa przez 4 minuty. Wszystkie jednostki zdolne do rzucania zaklęć Lodu korzystają jednak w tym czasie z premii +8 do Zaklęć."
            ],
            [
              "Wielki Mistrz",
              "Zatrzymuje regenerację Mana wszystkich jednostek na mapie, w tym rzucającego - działa przez 6 minuty. Wszystkie jednostki zdolne do rzucania zaklęć Lodu korzystają jednak w tym czasie z premii +10 do Zaklęć."
            ]
          ]
        },
        {
          "id": "92",
          "name": "Lodowa burza",
          "description": "Miota potężnym gradem w pobliskie jednostki przeciwnika",
          "level": 4,
          "mana": 65,
          "modifier": -6,
          "effects": [
            [
              "Normalna",
              "Tworzy ogromne kule gradowe, które zadają 100 punktów obrażeń wszystkim jednostkom nieprzyjaciela i budynkom w zasięgu dowodzenia."
            ],
            [
              "Mistrz",
              "Tworzy ogromne kule gradowe, które zadają 200 punktów obrażeń wszystkim jednostkom nieprzyjaciela i budynkom w zasięgu dowodzenia."
            ],
            [
              "Wielki Mistrz",
              "Tworzy ogromne kule gradowe, które zadają 300 punktów obrażeń wszystkim jednostkom nieprzyjaciela i budynkom w zasięgu dowodzenia."
            ]
          ]
        }
      ]
    },
    {
      "id": "Chaos",
      "name": "Zaklęcia Chaosu",
      "spells": [
        {
          "id": "93",
          "name": "Przemiana Bitwy",
          "description": "Zmienia losowo wartości walki u pobliskich jednostek",
          "level": 1,
          "mana": 6,
          "modifier": 0,
          "effects": [
            [
              "Normalna",
              "Losowo i trwale zmienia umiejętność Walki wszystkich jednostek (własnych i nieprzyjacielskich) w zasięgu dowodzenia o +/- 1-3."
            ],
            [
              "Mistrz",
              "Losowo i trwale zmienia umiejętność Walki wszystkich jednostek (własnych i nieprzyjacielskich) w zasięgu dowodzenia o +/- 1-6."
            ],
            [
              "Wielki Mistrz",
              "Losowo i trwale zmienia umiejętność Walki wszystkich jednostek (własnych i nieprzyjacielskich) w zasięgu dowodzenia o +/- 1-8."
            ]
          ]
        },
        {
          "id": "94",
          "name": "Przemiana Szybkości",
          "description": "Zmienia losowo szybkość pobliskich jednostek",
          "level": 1,
          "mana": 8,
          "modifier": 0,
          "effects": [
            [
              "Normalna",
              "Losowo i trwale zmienia Szybkość wszystkich jednostek (własnych i nieprzyjacielskich) w zasięgu dowodzenia o +/- 1-3."
            ],
            [
              "Mistrz",
              "Losowo i trwale zmienia Szybkość wszystkich jednostek (własnych i nieprzyjacielskich) w zasięgu dowodzenia o +/- 1-5."
            ],
            [
              "Wielki Mistrz",
              "Losowo i trwale zmienia Szybkość wszystkich jednostek (własnych i nieprzyjacielskich) w zasięgu dowodzenia o +/- 1-7."
            ]
          ]
        },
        {
          "id": "95",
          "name": "Przemiana Zdrowia",
          "description": "Zmienia losowo poziom zdrowia pobliskich jednostek",
          "level": 1,
          "mana": 5,
          "modifier": 0,
          "effects": [
            [
              "Normalna",
              "Losowo i trwale zmienia maksymalną liczbę Punktów Zdrowia wszystkich jednostek (własnych i nieprzyjacielskich) w zasięgu dowodzenia o +/- 10-30."
            ],
            [
              "Mistrz",
              "Losowo i trwale zmienia maksymalną liczbę Punktów Zdrowia wszystkich jednostek (własnych i nieprzyjacielskich) w zasięgu dowodzenia o +/- 10-50."
            ],
            [
              "Wielki Mistrz",
              "Losowo i trwale zmienia maksymalną liczbę Punktów Zdrowia wszystkich jednostek (własnych i nieprzyjacielskich) w zasięgu dowodzenia o +/- 10-80."
            ]
          ]
        },
        {
          "id": "96",
          "name": "Przemiana Obrażeń",
          "description": "Zmienia losowo stopień uszkodzeń u pobliskich jednostek",
          "level": 1,
          "mana": 7,
          "modifier": 0,
          "effects": [
            [
              "Normalna",
              "Losowo i trwale zmienia ilość Obrażeń zadawanych przez wszystkie jednostki (własne i nieprzyjacielskie) w zasięgu dowodzenia o +/- 1-5."
            ],
            [
              "Mistrz",
              "Losowo i trwale zmienia ilość Obrażeń zadawanych przez wszystkie jednostki (własne i nieprzyjacielskie) w zasięgu dowodzenia o +/- 1-10."
            ],
            [
              "Wielki Mistrz",
              "Losowo i trwale zmienia ilość Obrażeń zadawanych przez wszystkie jednostki (własne i nieprzyjacielskie) w zasięgu dowodzenia o +/- 1-20."
            ]
          ]
        },
        {
          "id": "97",
          "name": "Przemiana Wieży",
          "description": "Zmienia losowo status pobliskich wież",
          "level": 2,
          "mana": 12,
          "modifier": 0,
          "effects": [
            [
              "Normalna",
              "Losowo i trwale zmienia statystyki wszystkich wież (własnych i nieprzyjacielskich) w zasięgu dowodzenia. Zmianie ulegają następujące wartości: Walka +\\- 1-3, Punkty Zdrowia +\\- 10-100, Szybkość +\\- 1-2, Obrażenia +\\- 1-10."
            ],
            [
              "Mistrz",
              "Losowo i trwale zmienia statystyki wszystkich wież (własnych i nieprzyjacielskich) w zasięgu dowodzenia. Zmianie ulegają następujące wartości: Walka +\\- 1-6, Punkty Zdrowia +\\- 10-200, Szybkość +\\- 1-3, Obrażenia +\\- 1-15."
            ],
            [
              "Wielki Mistrz",
              "Losowo i trwale zmienia statystyki wszystkich wież (własnych i nieprzyjacielskich) w zasięgu dowodzenia. Zmianie ulegają następujące wartości: Walka +\\- 1-8, Punkty Zdrowia +\\- 10-300, Szybkość +\\- 1-4, Obrażenia +\\- 1-20."
            ]
          ]
        },
        {
          "id": "98",
          "name": "Wysysanie Mana",
          "description": "Wysysa Mana z każdej jednostki w pobliżu",
          "level": 2,
          "mana": 12,
          "modifier": 0,
          "effects": [
            [
              "Normalna",
              "Wysysa Mana ze wszystkich wrogich bohaterów i jednostek rzucających zaklęcia w zasięgu dowodzenia."
            ],
            [
              "Mistrz",
              "Wysysa Mana ze wszystkich wrogich bohaterów i jednostek rzucających zaklęcia w podwójnym zasięgu dowodzenia."
            ],
            [
              "Wielki Mistrz",
              "Wysysa Mana ze wszystkich wrogich bohaterów i jednostek rzucających zaklęcia w potrójnym zasięgu dowodzenia."
            ]
          ]
        },
        {
          "id": "99",
          "name": "Przemiana Zasobów",
          "description": "Przemiana jednego surowca w inny",
          "level": 2,
          "mana": 30,
          "modifier": 0,
          "effects": [
            [
              "Normalna",
              "Wymienia zasoby jednego rodzaju na inne (jak umiejętność Handlu) przy losowym przeliczniku 40-60%."
            ],
            [
              "Mistrz",
              "Wymienia zasoby jednego rodzaju na inne (jak umiejętność Handlu) przy losowym przeliczniku 50-70%."
            ],
            [
              "Wielki Mistrz",
              "Wymienia zasoby jednego rodzaju na inne (jak umiejętność Handlu) przy losowym przeliczniku 60-80 %."
            ]
          ]
        },
        {
          "id": "100",
          "name": "Poznanie Zaklęcia",
          "description": "Rzucający zaklęcie chwilowo uczy się losowo wybranego zaklęcia",
          "level": 3,
          "mana": 30,
          "modifier": -4,
          "effects": [
            [
              "Normalna",
              "Pozwala rzucającemu poznać losowe zaklęcie na czas trwania bitwy. W 95 % przypadków będzie to zaklęcie poziomu 1 lub 2, a w 5 % przypadków - zaklęcie poziomu 3."
            ],
            [
              "Mistrz",
              "Pozwala rzucającemu poznać losowe zaklęcie na czas trwania bitwy. W 75 % przypadków będzie to zaklęcie poziomu 1 lub 2, a w 25 % przypadków - zaklęcie poziomu 3."
            ],
            [
              "Wielki Mistrz",
              "Pozwala rzucającemu poznać losowe zaklęcie na czas trwania bitwy. W 50 % przypadków będzie to zaklęcie poziomu 1 lub 2, a w 50 % przypadków - zaklęcie poziomu 3."
            ]
          ]
        },
        {
          "id": "101",
          "name": "Dziki Ogień",
          "description": "Rzucający zaklęcie miota czarnymi błyskawicami w jednostki przeciwnika",
          "level": 3,
          "mana": 32,
          "modifier": -5,
          "effects": [
            [
              "Normalna",
              "W magiczny sposób zadaje 50 punktów obrażeń wszystkim jednostkom nieprzyjaciela w zasięgu dowodzenia."
            ],
            [
              "Mistrz",
              "W magiczny sposób zadaje 100 punktów obrażeń wszystkim jednostkom nieprzyjaciela w zasięgu dowodzenia."
            ],
            [
              "Wielki Mistrz",
              "W magiczny sposób zadaje 150 punktów obrażeń wszystkim jednostkom nieprzyjaciela w zasięgu dowodzenia."
            ]
          ]
        },
        {
          "id": "102",
          "name": "Plaga Chaosu",
          "description": "Pobliskie jednostki przeciwnika tracą punkty zdrowia i zostają dotknięte plagą",
          "level": 4,
          "mana": 70,
          "modifier": -7,
          "effects": [
            [
              "Normalna",
              "Zaraża wszystkie jednostki nieprzyjaciela w zasięgu dowodzenia i obniża ich aktualną liczbę Punktów Zdrowia do 50 %."
            ],
            [
              "Mistrz",
              "Zaraża wszystkie jednostki nieprzyjaciela w zasięgu dowodzenia i obniża ich aktualną liczbę Punktów Zdrowia do 40 %."
            ],
            [
              "Wielki Mistrz",
              "Zaraża wszystkie jednostki nieprzyjaciela w zasięgu dowodzenia i obniża ich aktualną liczbę Punktów Zdrowia do 33 %."
            ]
          ]
        }
      ]
    }
  ]
};
