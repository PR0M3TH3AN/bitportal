/**
 * Branching conversations (D147): topics, lines, choices and what they
 * change, as data. The owner: "could we also think about branching
 * narrative conversations? Like NPCs in oblivion or Fallout ... It would
 * need to work at the NPC level and cast member level and companion level
 * just with more quality and sophistication as we move up the tier scale."
 *
 * The structure is the contract; a mind, where there is one, is only the
 * voice. At the NPC tier the author's lines are said as written and the
 * visitor picks among the options shown (or says one: plain word matching).
 * Every effect is one the conversation declares: a flag, how the character
 * feels about the visitor, a line in the quest log, an order to the body
 * (which the world checks), a scripted scene. Nothing a visitor or a model
 * writes becomes an effect.
 *
 * A world is a level (the owner): what happened in it is the visitor's own,
 * kept in the world's save for that visitor, there when they come back from
 * other worlds. A flag is the visitor's unless the maker marks it shared,
 * for everyone in the world (the owner's decision: story consequences stay
 * personal in the first worlds; the mark is kept, not leaned on).
 *
 * What a visitor brings from other worlds is nothing new (the owner's
 * decision, on the kit side's advice): an item they carry in the Bag
 * (NSWP-17), or an achievement another world gave them (NSWP-16). A
 * condition says which grade it asks for: `claimed`, the visitor's own
 * word, which holds now; or `granted`, signed by the world that gave it,
 * which the checker accepts and which never holds until the kit can sign.
 * A level save is claimed too. A world reads what is brought, never writes
 * another world's save, and takes achievements only from worlds its maker
 * lists.
 *
 * Lines are text: shown and spoken, never run. A conversation is a world's
 * own data, as a scene is: no kind, tag or field name is proposed, and the
 * story is a save (NSWP-12), never published by itself.
 *
 * Provenance: from nswp-agents (`src/dialogue.ts` at 079315ed), released
 * under MIT by the owner on 2026-12-15 (docs/backlog/dialogue-into-the-kit.md).
 * "D" numbers are nswp-agents' decisions. Changed on the way in: the voice's
 * types are here (the paid voice stays there), and the page's own storage
 * gave way to the kit's saves (`savedStories`).
 */
import type { SaveResult, Saves } from "./saves.js";
/**
 * A conversation's voice, for a world that has a mind to give it (the paid
 * tiers; none in the kit). Left out, every line is said as written, words are
 * matched to options for free, and words that mean none get `unmatched`.
 */
export interface DialogueVoice {
    /** The authored line in character, or null to say it as written. */
    line(o: {
        authored: string;
        attitude: number;
        heard?: string;
    }): Promise<string | null>;
    /** Which of the shown options the visitor's words mean, by its place, or null. */
    match(o: {
        said: string;
        options: readonly string[];
    }): Promise<number | null>;
    /** A reply in character to words that mean no option; it changes nothing. Null: nothing to say. */
    chat(o: {
        said: string;
        attitude: number;
        lastLine?: string;
    }): Promise<string | null>;
}
/**
 * Lines said in character once and shipped with the world, by "point/variant"
 * (the variant's place in `says`, 0 for one line): said in place of the
 * authored ones, free to every visitor.
 */
export type BakedLines = Record<string, string>;
/** When something is shown or said. Every condition in a list must hold. */
export type Cond = 
/** A flag is set (or, with `is: false`, not set): the visitor's, or the world's shared one. */
{
    flag: string;
    is?: boolean;
}
/** How the character feels about the visitor, from -10 to 10. */
 | {
    attitude: {
        atLeast?: number;
        atMost?: number;
    };
}
/** A thing's declared state in the world. */
 | {
    state: {
        thing: string;
        key: string;
        is: string;
    };
}
/** Something this visitor was seen to do here ("served:tea"), told by the world. */
 | {
    saw: string;
}
/** The visitor carries this item (its coordinate in the Bag, NSWP-17), at this grade. */
 | {
    carries: string;
    grade?: Grade;
}
/** Another world gave the visitor this achievement (NSWP-16), at this grade; only from worlds the conversation takes. */
 | {
    achievement: string;
    from: string;
    grade?: Grade;
}
/** The visitor has been at this point of a conversation before. */
 | {
    visited: string;
};
/**
 * How sure a fact from elsewhere is: `claimed`, the visitor's own word;
 * `granted`, signed by the world that gave it (never, until the kit can sign).
 */
export type Grade = "claimed" | "granted";
/** What reaching a point, or choosing an option, does. */
export type Effect = 
/** Sets a flag (or clears it, `to: false`); `shared` for everyone in the world. */
{
    set: string;
    to?: boolean;
    shared?: boolean;
}
/** Changes how the character feels about the visitor, by this much. */
 | {
    attitude: number;
}
/** A line in the visitor's quest log, by its id; `done` crosses it off. */
 | {
    quest: string;
    line: string;
    done?: boolean;
}
/** Words given to the character's body as an order: the rules carry it out and the world checks it. */
 | {
    order: string;
}
/** A scripted scene the host gave by this id (D141). */
 | {
    play: string;
};
export interface Option {
    /** What the visitor says. */
    say: string;
    when?: Cond[];
    do?: Effect[];
    /** The point it leads to, or "end". */
    to: string;
    /** Shown only until it has been chosen once. */
    once?: boolean;
}
export interface DialogueNode {
    /** What the character says here: one line, or the first whose conditions hold. */
    says: string | Array<{
        when?: Cond[];
        text: string;
    }>;
    /** What reaching this point does. */
    do?: Effect[];
    /** What the visitor may answer. None: the conversation ends here. */
    options?: Option[];
}
export interface Conversation {
    /** Lower-case letters, digits and hyphens. */
    id: string;
    /** Who speaks it, for the quest log and the record. */
    speaker: string;
    /** The point it opens at. */
    start: string;
    /** How the character feels about a visitor it has not met (0 unless said). */
    attitude?: number;
    /** What it says to words it cannot match to an option (NPC tier). */
    unmatched?: string;
    /** The worlds whose achievements it takes, by their address; none unless listed. */
    takesFrom?: string[];
    nodes: Record<string, DialogueNode>;
}
/** A visitor's story in one world: the level save (D147). */
export interface Story {
    /** The visitor's own flags. */
    flags: Record<string, boolean>;
    /** How each character feels about the visitor, by conversation id. */
    attitude: Record<string, number>;
    /** What the visitor was seen to do here. */
    saw: string[];
    /** Points of each conversation reached, as "conversation/point". */
    visited: string[];
    /** Options chosen once, as "conversation/point/index". */
    chosen: string[];
    /** The quest log: each line by its id. */
    quest: Record<string, {
        line: string;
        done: boolean;
        from: string;
    }>;
}
export declare const emptyStory: () => Story;
/** Where stories are kept: the world's save for each visitor. */
export interface StoryStore {
    load(world: string, visitor: string): Story | null;
    save(world: string, visitor: string, story: Story): void;
    /** The world's shared flags, for everyone in it. */
    loadShared(world: string): Record<string, boolean>;
    saveShared(world: string, flags: Record<string, boolean>): void;
}
/** A store in memory, for tests and a visit that keeps nothing. */
export declare function memoryStore(): StoryStore;
export interface SavedStoriesOptions {
    /** The save slot (`saves.save(data, slot)`): "story" unless said. */
    slot?: string;
    /**
     * The least time between two writes, in ms (60 000 unless said): a save may be written at most 60 times an hour
     * (SAVE_LIMITS), and a conversation changes the story at every point. The last change is always written: when
     * this time is up, at `flush()`, and when the page is hidden or closed.
     */
    everyMs?: number;
    /**
     * Where the world's shared flags are kept, for everyone in it. Left out, they are kept in this visitor's own save
     * with the rest: shared between this visitor's conversations in the world, and nobody else's.
     */
    shared?: Pick<StoryStore, "loadShared" | "saveShared">;
    /** For tests: the page whose hiding writes the story at once. */
    page?: Pick<EventTarget, "addEventListener" | "removeEventListener"> | null;
}
export interface SavedStories extends StoryStore {
    /** Writes the story now if it changed. Null if nothing had changed. */
    flush(): Promise<SaveResult | null>;
    /** Stops listening to the page; writes what changed first. */
    dispose(): Promise<SaveResult | null>;
}
/**
 * Stories kept in the kit's saves (NSWP-12): sealed to the visitor, on this device at once and with their account
 * when they are signed in, so the story is there on their next device. A guest's stays on the device and is taken
 * up by their account (saves.ts). The save is already the visitor's own, so the `visitor` a runner names is not
 * used to keep it: one story for each world, whoever they are signed in as.
 *
 *   const stories = await savedStories(createSaves({ signer }));
 *   new DialogueRunner(conversation, { world: "cafe", visitor: "me", store: stories, say });
 *
 * A story too big for one save (32 KB) is still kept for this visit, and `flush()` says it wasn't saved.
 */
export declare function savedStories(saves: Pick<Saves, "load" | "save">, o?: SavedStoriesOptions): Promise<SavedStories>;
export interface CheckOptions {
    /** The worlds whose achievements the conversation takes. */
    takesFrom?: readonly string[];
    /** The world's things, for conditions on their state. */
    things?: readonly string[];
    /** Scenes the host gives by id. */
    scenes?: readonly string[];
    /** Filled in by the checker. */
    points: string[];
}
/**
 * What is wrong with a conversation that came as data: shapes, ids, points
 * that lead nowhere or that nothing reaches, and a point whose every option
 * could be hidden (a dead end). Empty when nothing is.
 */
export declare function checkConversation(input: unknown, o?: {
    things?: readonly string[];
    scenes?: readonly string[];
}): string[];
/**
 * The option a visitor's own words name, by the words they share, or null
 * if none is a clear match (D147; the Orchestrator: "say it or press it,
 * in VR, free"). No model.
 */
export declare function matchOption(said: string, options: readonly string[]): number | null;
/** What the visitor sees at a point: the line, and the options they may answer with. */
export interface Turn {
    point: string;
    says: string;
    options: Array<{
        index: number;
        say: string;
    }>;
    /** A point with no options: its line said, the conversation is over. */
    ended?: boolean;
}
/** What a conversation asks of its host: the world, and the character's body and voice. */
export interface DialogueHost {
    /**
     * Told, each time a point is reached, the lines the character may say
     * next: one for each answer the visitor is shown (D197). For a voice to
     * make ahead; it changes nothing of the conversation.
     */
    expect?(lines: string[]): void;
    /** The world's id: the level its save belongs to. */
    world: string;
    /** Who the visitor is, as the world knows them. */
    visitor: string;
    store: StoryStore;
    /** A thing's declared state in the world. */
    state?(thing: string, key: string): string | undefined;
    /**
     * How sure it is that the visitor carries this item (from the Bag): the
     * grade, or null if not. None yet: the kit's Bag is not read here.
     */
    carries?(coordinate: string): Grade | null;
    /** The same for an achievement from another world. */
    achievement?(id: string, from: string): Grade | null;
    /** The character says a line (its face and beeps follow, D142). */
    say(text: string): void;
    order?(words: string): void;
    play?(scene: string): void;
    /** The story changed (a flag, the quest log): for the host to redraw. */
    changed?(story: Story): void;
    /**
     * Lines said in character once and shipped with the world (D148): said
     * in place of the authored ones, at any tier, free.
     */
    baked?: BakedLines;
    /** A mind's voice, at the Cast member and Companion tiers (D148). Left out, the NPC tier's. */
    voice?: DialogueVoice | null;
    /** How long a line waits for the voice before it is said as written, in ms (2500 unless said). */
    voiceMs?: number;
}
/** One visitor in one conversation, at the NPC tier: the author's lines, the visitor's choices. */
export declare class DialogueRunner {
    readonly conversation: Conversation;
    private readonly host;
    private story;
    private shared;
    private point;
    private shown;
    constructor(conversation: Conversation, host: DialogueHost);
    /** Where it is, or null when not talking. */
    get at(): string | null;
    /** How the character feels about the visitor. */
    get attitude(): number;
    /** The visitor's quest log, open lines first. */
    get quest(): Array<{
        id: string;
        line: string;
        done: boolean;
        from: string;
    }>;
    /** A copy of the visitor's story here. */
    get saved(): Story;
    /** The world saw the visitor do something ("served:tea"). */
    note(event: string): void;
    /** Opens the conversation at its start. */
    open(): Turn;
    /** The visitor picks an option shown; null when the conversation ends. */
    choose(index: number): Turn | null;
    /** The visitor's own words, matched to an option shown; else the unmatched line, and nothing changes. */
    answer(words: string): Turn | null;
    /**
     * The visitor's own words, at any tier (D148): the free matcher first;
     * where it cannot place them and there is a voice, the voice is asked
     * which shown option they meant, by its number; meaning none, a reply in
     * character that changes nothing. With no voice, as `answer`.
     */
    answerFreely(words: string): Promise<Turn | null>;
    /** The visitor walks off: the conversation ends where it is. */
    leave(): void;
    private go;
    private view;
    /** The line said at a point: its text, and its key for a baked line. */
    private lineAt;
    /** The visitor's last own words, for the voice to hear. */
    private heard;
    /** Says a line: baked if shipped; else by the voice, as written if it is slow or refuses. */
    private speak;
    /** A voice's answer, or null if it fails or takes longer than it may. */
    private timed;
    private indexOf;
    private all;
    private holds;
    private apply;
    /** Another character's conversation may have changed the visitor's story since: start from the save. */
    private reload;
    private keep;
}
