// AUTO-GENERATED - do not edit.
declare class templar_assassin_meld extends Ability implements INuke, IBuff {
	public readonly BuffModifierName = "modifier_templar_assassin_meld"
	public IsBuff(): this is IBuff
	public get IsInvisibility(): boolean
	/** Her swing out of Meld brings its bonus damage and armor break with it. */
	public get RidesAttack(): boolean
	/** The swing she begins in Meld carries it - and ends Meld. */
	public RidesSwing(): boolean
	/**
	 * The bonus damage the swing out of Meld deals, laying the armor break with it: a cast before
	 * that swing ends Meld at once.
	 */
	public get RevealBonusDamage(): number
	public IsNuke(): this is INuke
	public GetBaseDamageForLevel(level: number): number
	/**
	 * `bonus_damage` as raw damage at `target`, a unit Psi Blades carries it onto, with the armor its
	 * break takes off counted in: the break lands first.
	 */
	public SpilledOn(target: Unit): number
	public GetBaseSpeedForLevel(_level: number): number
	/** Her attack at the roll `context` asks for, the lowest with none named, and Meld's own damage. */
	public GetRawDamage(target: Unit, context?: IDamageContext): number
	public GetDamage(target: Unit, context?: IDamageContext): number
	/**
	 * Her attack range, as Meld makes it: its `attack_range_bonus` (a talent's) is on only while it
	 * lasts - she swings from there without a step, which would end it.
	 */
	public get CastRange(): number
}
