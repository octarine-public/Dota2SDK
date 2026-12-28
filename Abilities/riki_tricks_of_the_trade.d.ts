// AUTO-GENERATED - do not edit.
declare class riki_tricks_of_the_trade extends Ability {
	/** Each strike is an attack of Riki's. */
	public get StrikesAsAttack(): boolean
	/**
	 * Seconds before the channel's end its last strike comes: the strikes spread over the channel
	 * less this. The ability's data does not say.
	 */
	public static readonly LastStrikeBefore = 0.1
	/** Its cast dodges the projectiles flying at its caster. */
	public get Disjoints(): boolean
	/** The dodge comes first, the state after it. */
	public get DodgesFirst(): boolean
	/** His strikes come all through the channel, round him where he is; the end of it brings nothing. */
	public get ChannelLands(): boolean
	public GetBaseAOERadiusForLevel(level: number): number
	public get AppliesUnitState(): bigint
	/** He is out of the game with it: what asks for that alone, Glimpse, misses him too. */
	public get GuardUnitState(): bigint
	/** The invulnerability is Riki's own, not of the units he strikes. */
	public get StatesOnCaster(): boolean
	/**
	 * Riki's strikes while he channels: `attack_count` of them, `scepter_bonus_attacks` more with
	 * the Scepter, which also adds `scepter_bonus_duration` to the channel. The first comes as the
	 * channel starts and the rest spread over the channel less `LastStrikeBefore`, each at the units it picks
	 * (`TickChance`) and as hard as `TickBonus`; none after a unit walks out of `radius`.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	/** A strike from behind: `attack_damage` and the Backstab of Riki's Agility. */
	public TickBonus(target: Unit): number
	/**
	 * Chance a strike picks `target`: each picks `interval_targets` of the enemy heroes and creeps
	 * within `radius` of it, where it is cast, at random - surely while no more stand there.
	 */
	public TickChance(target: Unit, _tick: number): number
}
