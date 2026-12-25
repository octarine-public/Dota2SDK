// AUTO-GENERATED - do not edit.
/**
 * Geminate Attack: once a cooldown an attack on autocast launches `extra_attack` more after it. With
 * the Shard one goes, too, at each unit Shukuchi marked (`modifier_shukuchi_geminate_attack_mark`).
 */
declare class modifier_weaver_geminate_attack extends Modifier {
	/** Game time Shukuchi's last volley at the marked units goes off; -Infinity for none. */
	public VolleyAt: number
	/**
	 * `extra_attack` attacks `delay` seconds apart with `bonus_damage` on top, beside the first attack
	 * launched off cooldown; none from an illusion, under Break or at an ally.
	 */
	public AttackRepeatRule(target: Unit, out: IAttackRepeat): boolean
	/** Raw damage each extra attack has on top: `bonus_damage`. */
	public get ExtraDamage(): number
	/** An attack of Shukuchi's volley at a unit it marked: `bonus_damage` on top. */
	public ThrownAttack(shot: TrackingProjectile, target: Unit, out: IThrownAttack): boolean
}
