// AUTO-GENERATED - do not edit.
/**
 * Zombie Bite: Undying lunges `bonus_attack_range` past his attack range and lands an attack
 * `damage` stronger, which turns a hero into a zombie (`modifier_undying_bite_zombie`) for
 * `zombie_duration`.
 */
declare class undying_bite extends Ability implements INuke {
	public get CastRange(): number
	public IsNuke(): this is INuke
	public GetBaseDamageForLevel(level: number): number
	public GetDamage(target: Unit, context?: IDamageContext): number
}
