import { Link } from "react-router-dom";

export function AboutUsPage() {
  return (
    <div className="skill-page about-gre-page">
      <h1>About Us</h1>

      <h2>Why this exists</h2>
      <p>
        I built the first version of this app for my wife.
      </p>
      <p>
        She was studying for the GRE, working through practice sets that felt
        like an enormous, undifferentiated pile of questions — some too easy,
        some she'd already mastered, some testing something she'd never
        actually been taught, with no real sense of which specific skill
        needed the work. I have a PhD in mathematics and I teach college math
        for a living, so I did what I do with my own students: broke the
        material down into the actual, individual skills being tested, and
        built a way to practice each one specifically until it was solid.
      </p>
      <p>
        That started as a Quant-only tool. It didn't stay that way for long —
        a GRE score is Verbal and Writing too, and a study plan that only
        covers a third of the test isn't really a study plan. So the same
        idea got applied to the rest of the exam: Verbal broken into its real
        question types instead of one undifferentiated pile, vocabulary
        taught and re-tested on a schedule instead of crammed once and
        forgotten, and a place to actually practice the essays instead of
        just reading about them.
      </p>

      <h2>Our philosophy</h2>
      <p>
        The GRE doesn't reward doing more practice — it rewards getting the
        right answer, reliably, inside a strict time limit. Those are not the
        same skill. A large number of Quant questions can be answered
        correctly without grinding through a full textbook derivation: by
        backsolving from the answer choices, plugging in convenient numbers,
        eliminating what can't be right, or simply using number sense. That
        isn't cheating the test — it's understanding it. So every question
        here that has a genuine shortcut ships with two solutions: the
        standard one, so you actually understand the underlying math, and the
        shortcut, so you know the faster path a strong test-taker would
        actually use on test day.
      </p>
      <p>
        Verbal gets the same treatment. Guessing at a Text Completion or
        Sentence Equivalence blank isn't a vocabulary problem so much as a
        pattern-recognition problem, and both take a vocabulary you actually
        have on hand — which is why the{" "}
        <Link to="/vocab">vocabulary trainer</Link> exists: short lessons,
        words used in a real story instead of a bare list, and spaced
        repetition so a word you learned in week one is still there in week
        six instead of quietly fading, the way flashcards you cram once
        always do.
      </p>
      <p>
        Everything else follows from the same idea across all three sections.
        Skills are tracked individually, so you always know exactly what's
        weak instead of guessing. Practice is recommended from your own
        mastery map instead of a fixed, one-size-fits-all sequence. And the{" "}
        <Link to="/mock-test">Mock Test</Link> is built to mirror the real
        GRE's section-level adaptivity as closely as possible, so a score
        estimate here actually means something — because the goal was never
        "more practice." It's the best score you're capable of, and getting
        there as efficiently as your time allows.
      </p>
      <p>
        This is a free, ad-free, self-study tool. It started as something
        built for one person studying for one test. If it helps you too,
        that's the whole point.
      </p>

      <h2>A note on accuracy</h2>
      <p>
        This is a young, growing tool, and content this size — thousands of
        questions and vocabulary items across Quant and Verbal — doesn't all
        get hand-checked before it ships. Every item is validated
        automatically (answer keys, formatting, cross-references), but that
        catches structural mistakes, not a genuinely wrong explanation or an
        awkward question. If something looks off while you're practicing, the{" "}
        <strong>"Report a problem or ask about this question"</strong> link
        under every question is the fastest way to tell me — it goes straight
        to review, and if you're signed in you'll see my reply in your{" "}
        <Link to="/inbox">Inbox</Link>. I'd rather you flag ten things that
        turn out fine than stay quiet about the one that's actually wrong.
      </p>

      <h2>Contact</h2>
      <p>
        For a question-specific error or unclear explanation, use the report
        link on that question — it gives me the exact context I need. For
        anything else — bugs, feature requests, general feedback — the
        fastest way to reach me is to{" "}
        <a
          href="https://github.com/RRejuan/Easy_GRE_QUANT/issues"
          target="_blank"
          rel="noopener noreferrer"
        >
          open an issue on GitHub
        </a>
        . I read every one.
      </p>
    </div>
  );
}
