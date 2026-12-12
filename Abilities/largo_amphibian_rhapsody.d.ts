// AUTO-GENERATED - do not edit.
/**
 * Amphibian Rhapsody: on, Largo's bar takes his three songs in the places of Catchy Lick,
 * Frogstomp and Croak of Genius (`Swaps`). The first song may be strummed at any time and starts
 * the rhythm (`SongStartTime`); after it a beat comes every `rhythm_interval`, and a song takes
 * only within half of `rhythm_grace_period` of a beat. One song per beat (`BeatPlayed`).
 */
declare class largo_amphibian_rhapsody extends Ability {
	/**
	 * Game time of the first song of the current rhapsody: beats are counted from it. Keeps the
	 * previous rhapsody's value until `FirstSongPlayed`.
	 */
	public readonly SongStartTime: number
	/** Whether a song was strummed in the current rhapsody. */
	public readonly FirstSongPlayed: boolean
	/**
	 * Whether the rhapsody on takes `ability` off Largo's bar, a song in its place: Catchy Lick,
	 * Frogstomp or Croak of Genius, a mode's own version of one (`largo_dc_catchy_lick`) included.
	 */
	public Swaps(ability: Ability): boolean
	/** The radius round Largo his songs take, the rhapsody's own. */
	public GetBaseAOERadiusForLevel(level: number): number
	/** Seconds between two beats. */
	public get BeatInterval(): number
	/** Seconds wide a beat is: a strum within half of it either side takes. */
	public get BeatGrace(): number
	/**
	 * Seconds from the beat nearest to the game time `time`, negative before it; NaN while the
	 * rhapsody is off or before its first song.
	 */
	public FromBeat(time: number): number
	/**
	 * Whether the beat whose window is open now already has its song: the server schedules no
	 * next window until this one closes (`modifier_largo_amphibian_rhapsody_self.NextWindowAt`).
	 */
	public get BeatPlayed(): boolean
	/**
	 * Whether a song strummed at the game time `time` takes: any time before the first song; after
	 * it from the beat up to half its grace, less a tick. Aiming at the beat rather than the
	 * window's edge leaves room for the strum to land a little early or late.
	 */
	public OnBeatAt(time: number): boolean
}
