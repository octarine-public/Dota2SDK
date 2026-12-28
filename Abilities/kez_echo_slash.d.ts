// AUTO-GENERATED - do not edit.
/**
 * Echo Slash strikes 0.1 s after its cast, not on it: its `ActivationDelay`, the server's own and
 * not in the data.
 */
declare class kez_echo_slash extends Ability implements INuke {
	/** Each slash is an attack of Kez's. */
	public get StrikesAsAttack(): boolean
	/** Echo Slash's `travel_distance` at its level. */
	public get TravelDistance(): number
	public IsNuke(): this is INuke
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseCastRangeForLevel(level: number): number
	public GetBaseActivationDelayForLevel(_level: number): number
	/** The server's own, not in the data. */
	public get StartsAhead(): number
	/** The first strike, of Kez's attack at the roll `context` asks for, the lowest with none named. */
	public GetRawDamage(target: Unit, context?: IDamageContext): number
	public GetDamage(target: Unit, context?: IDamageContext): number
	/**
	 * The echoes after the first strike (Liquipedia): `katana_strikes` strikes in all,
	 * `strike_interval` apart, each as the first (`TickBonus`), at a unit still in the line
	 * (`WhileInArea`); one late is due on the next server tick (`WholeTicks`).
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	/**
	 * An echo strikes as the first, but for the katana swap's bonus base damage
	 * (`katana_swap_bonus_damage` percent, while `modifier_kez_switch_weapons_flutter_katana` is
	 * on): the first strike spends it.
	 */
	public TickBonus(target: Unit, strength?: ATTACK_DAMAGE_STRENGTH): number
	/** The slash covers its line at once. */
	public get SkillShotType(): ESkillShotType
	/** The slash strikes along the way Kez faces: he is turned to his target before it is cast. */
	public get UsesRotation(): boolean
}
