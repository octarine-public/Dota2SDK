// AUTO-GENERATED - do not edit.
/**
 * The Tormentor's Reflect: a share of each hit it takes from a hero goes back, split evenly,
 * at that hero and every other enemy hero within `radius` of it, as damage of the hit's type;
 * a spell-immune hero takes none and is not counted.
 */
declare class modifier_miniboss_reflect extends Modifier {
	/**
	 * Percent of a hit's damage reflected at game time `time` (`GameRules.GameTime`):
	 * `passive_reflection_pct` plus `passive_reflection_bonus_per_kill` for each Tormentor killed
	 * before, up to `passive_reflection_max_from_kills`, as the server sends it on the modifier,
	 * plus `passive_reflection_bonus_per_interval` for each whole `dota_tormentor_upgrade_rate`
	 * seconds of game time.
	 */
	public ReflectionPercentAt(time?: number): number
	/**
	 * What a hit of `raw` damage of `damageType` from the hero `source` sends back at it:
	 * `ReflectionPercentAt` now of the damage the Tormentor takes, shared evenly by `source` and
	 * the other real enemy heroes within `radius` of the Tormentor, through `source`'s
	 * resistances. 0 from anything but a real hero, and from a spell-immune one.
	 */
	public DamageReturnedTo(source: Unit, raw: number, damageType: DAMAGE_TYPES): number
	/**
	 * The share of every hurt on its way to the Tormentor within `horizon` seconds that comes back at
	 * the hero `victim` within `radius`, whoever deals it: `victim`'s own hurts are told apart
	 * (`Unit.OwnAttackHits`), and damage sent back is not sent on.
	 */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
}
