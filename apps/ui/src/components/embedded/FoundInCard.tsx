import type { FoundIn } from './parseFoundIn';
import { Words } from './Words';

// How an embedded lesson ends (```found-in): where what it taught is used in
// real life, written as the lesson's own text, a paragraph and its uses as a
// list, with no box, title or colour around it. The fence still names a
// picture per use, which the page no longer draws.

export function FoundInCard({ foundIn }: { foundIn: FoundIn }) {
  return (
    <div data-found-in className="font-sans whitespace-normal">
      <p>
        <Words text={foundIn.text} />
      </p>
      <ul>
        {foundIn.uses.map(({ icon, text }) => (
          <li key={icon}>
            <Words text={text} />
          </li>
        ))}
      </ul>
    </div>
  );
}
