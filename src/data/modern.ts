import type { Opening } from './types.ts';

const centre = `1.e4 {White takes space and opens the f1-bishop.}
  g6 {Make room for the bishop on g7. White can take the centre, but will have to defend it.}
  2.d4 {The two pawns control four squares on the fifth rank.}
  Bg7 {Put pressure on d4 before committing either knight. The bishop can see all the way to a1 if the centre opens.}`;

const main = `${centre}
  3.Nc3 {White defends e4 but blocks the c-pawn.}
  d6 {Control e5 and free the c8-bishop. Leaving the knight on g8 means e5 will not attack it.}`;

export const modern: Opening = {
  id: 'modern',
  name: 'Modern Defence',
  side: 'black',
  summary: 'Start with ...g6 and ...Bg7, then attack the centre White builds. Watch d4 on the long diagonal and decide when to strike with ...c5 or ...e5.',
  chapters: [
    {
      id: 'modern-be3',
      name: 'Queenside castling (4.Be3)',
      ideas: [
        'White often wants Qd2, long castling and a kingside pawn storm. Look for counterplay on the wing where the white king will live.',
        'A pawn on b5 can advance to b4 and dislodge the knight that guards e4. Check whether White can open the a-file first.',
      ],
      lines: [
        {
          id: 'modern-be3-long',
          name: 'Long castling with 5.Qd2 and 6.O-O-O',
          pgn: `${main}
            4.Be3 {The bishop supports d4 and clears c1 for the king.}
            a6 {Prepare ...b5 with pawn support. White has already put a target on c3.}
            5.Qd2 {White connects the queen and bishop for a possible Bh6.}
            b5 {Gain space and prepare to chase the c3-knight with ...b4.}
            6.O-O-O {The king moves onto the wing where Black has gained space.}
            Bb7 {Aim a second bishop at the centre. This one targets e4 while the g7-bishop eyes d4.}
            7.f3 {White reinforces e4 so the knight can move if attacked.}
            Nd7 {Develop without blocking the b7-bishop. The knight supports ...c5 and can jump to b6.}`,
        },
        {
          id: 'modern-be3-a4',
          name: 'White stops the expansion with 5.a4',
          pgn: `${main} 4.Be3 a6
            5.a4 {White attacks b5 before Black can occupy it.}
            Nf6 {Switch to the centre. Attack e4 and clear the way for castling while White has spent a tempo on the wing.}
            6.Nf3 {White develops and adds protection to d4.}
            O-O {Get the king safe before opening the centre. Watch for a chance to attack d4 with ...c5.}`,
        },
      ],
    },
    {
      id: 'modern-f4',
      name: 'Austrian setup (4.f4)',
      ideas: [
        'White has three central pawns but has spent time moving them. Attack d4 before White finishes developing.',
        'When White advances e5, count the attackers on that square and look for an exchange that opens the g7-bishop.',
      ],
      lines: [
        {
          id: 'modern-f4-e5',
          name: 'Central advance with 5.Nf3 and 6.e5',
          pgn: `${main}
            4.f4 {White supports e5 and leaves the king on the e-file.}
            a6 {Prepare queenside expansion while keeping f6 clear of a knight that e5 could chase.}
            5.Nf3 {The knight reinforces d4 and supports the advance to e5.}
            b5 {Take queenside space. The threat of ...b4 makes the c3-knight a less reliable defender.}
            6.e5 {White tries to close the long diagonal and gain space.}
            Bb7 {Use the newly vacated e4-square to put pressure on the knight on f3.}`,
        },
        {
          id: 'modern-f4-bd3',
          name: 'Bishop development with 6.Bd3',
          pgn: `${main} 4.f4 a6 5.Nf3 b5
            6.Bd3 {The bishop protects e4 and points toward the kingside.}
            Bb7 {Attack e4 again. If the e-pawn advances, the bishop will look straight at f3.}
            7.O-O {White brings the king to safety and puts a rook behind the f-pawn.}
            Nd7 {Support ...c5 against d4 and keep the b7-bishop active.}`,
        },
      ],
    },
    {
      id: 'modern-classical',
      name: 'Classical development (4.Nf3)',
      ideas: [
        'The knight on f3 keeps the f-pawn at home for now. Black has time to develop and fight for the queenside.',
        'If White plays a4, reconsider ...b5. A central break may be more useful than another pawn move on the wing.',
      ],
      lines: [
        {
          id: 'modern-classical-be2',
          name: 'Quiet setup with 5.Be2 and 6.O-O',
          pgn: `${main}
            4.Nf3 {The knight guards d4 and prepares short castling.}
            a6 {Support ...b5 and take b5 away from White’s minor pieces.}
            5.Be2 {White prepares to castle without exposing the bishop to a pawn attack on c4.}
            b5 {Create room for the bishop on b7 and threaten to gain another tempo with ...b4.}
            6.O-O {White completes kingside development.}
            Bb7 {Put pressure on e4. Moving the c3-knight now has a cost.}
            7.Re1 {The rook adds a defender to e4.}
            Nd7 {Prepare ...c5 to attack d4, the other half of White’s centre.}`,
        },
        {
          id: 'modern-classical-order',
          name: 'Early knight move with 2.Nf3 and 5.Bc4',
          pgn: `1.e4 g6
            2.Nf3 {White develops before deciding where the d-pawn belongs.}
            Bg7 {Complete the fianchetto. If White plays d4, the bishop will already be attacking it.}
            3.d4 {White takes the centre with the knight already on f3.}
            d6 {Restrain e5 and open the diagonal for the c8-bishop.}
            4.Nc3 {This reaches the same position as the classical move order.}
            a6 5.Bc4 {White targets f7 and prepares to castle.}
            e6 {Block the bishop’s route to f7 and prepare to challenge it with ...d5.}
            6.O-O {White gets the king out of the centre.}
            Ne7 {Develop behind the e6-pawn, supporting ...d5 and keeping the long diagonal open.}`,
        },
      ],
    },
    {
      id: 'modern-c3',
      name: 'Pawn centre (3.c3)',
      ideas: [
        'The c3-pawn supports d4 but takes the best square away from the b1-knight.',
        'After exchanging on d4, look for pressure down the c-file and against the remaining central pawns.',
      ],
      lines: [
        {
          id: 'modern-c3-exchange',
          name: 'Open centre with 4.exd5 and 5.Nf3',
          pgn: `${centre}
            3.c3 {White wants to recapture on d4 with a pawn.}
            d5 {Challenge e4 immediately. The knight cannot come to c3 to defend it.}
            4.exd5 {White gives up the e-pawn to remove Black’s central pawn.}
            Qxd5 {Recover the pawn. With c3 occupied, White cannot gain a tempo with Nc3.}
            5.Nf3 {White develops and reinforces d4.}
            Nf6 {Develop toward the centre, cover e4 and prepare to castle.}`,
        },
        {
          id: 'modern-c3-advance',
          name: 'Closed centre with 4.e5',
          pgn: `${centre} 3.c3 d5
            4.e5 {White gains kingside space and shuts the g7-bishop out of the centre.}
            c5 {Attack d4, the base of the chain. If d4 falls, e5 loses its pawn support.}
            5.Nf3 {White develops while holding d4.}
            Nc6 {Add a second attacker to d4 and put pressure on e5.}
            6.Be2 {White prepares to castle.}
            Bg4 {Develop outside the pawn chain and challenge the knight that holds d4.}`,
        },
      ],
    },
    {
      id: 'modern-c4',
      name: 'Broad centre (3.c4)',
      ideas: [
        'White controls d5 with two pawns, but c4 leaves d4 without c-pawn support.',
        'An early ...e5 can tempt d4 forward. After a queen exchange, losing castling rights matters less if the centre is safe.',
      ],
      lines: [
        {
          id: 'modern-c4-push',
          name: 'White closes the centre with 5.d5',
          pgn: `${centre}
            3.c4 {White claims d5 before developing the b1-knight.}
            d6 {Prepare ...e5 with a pawn ready to recapture.}
            4.Nc3 {White adds support to e4 and d5.}
            e5 {Challenge d4. White must decide whether to advance, exchange or keep the tension.}
            5.d5 {White takes space and closes the d-file.}
            f5 {Strike at e4 before developing the g8-knight. The f-pawn needs a clear path through f6.}
            6.exf5 {White opens the e-file and tries to disturb the kingside pawns.}
            Bxf5 {Develop with the recapture, keeping the g6-pawn in front of the king.}`,
        },
        {
          id: 'modern-c4-trade',
          name: 'Queen trade with 5.dxe5 and 6.Qxd8+',
          pgn: `${centre} 3.c4 d6 4.Nc3 e5
            5.dxe5 {White opens the d-file to force a queen exchange.}
            dxe5 {Restore material and keep a pawn on e5 controlling d4.}
            6.Qxd8+ {White removes the queens and denies Black castling rights.}
            Kxd8 {Recapture with the king. With queens gone, develop quickly and look to move the king off the open file.}`,
        },
      ],
    },
  ],
};
