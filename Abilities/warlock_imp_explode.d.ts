// AUTO-GENERATED - do not edit.
/**
 * Eldritch Explosion, an imp of Warlock's: `explosion_delay` after it dies or touches a hero it
 * bursts for the `imp_explode` of his Eldritch Summoning, `explosion_nonhero_reduce` percent less at
 * a unit that is no hero.
 */
declare class warlock_imp_explode extends Ability {
	public get SkillShotType(): ESkillShotType
	public GetBaseActivationDelayForLevel(level: number): number
	public GetBaseAOERadiusForLevel(level: number): number
	/** `imp_explode` of the Warlock on the imp's side; 0 while none is seen. */
	public GetBaseDamageForLevel(_level: number): number
	public GetRawDamage(target: Unit): number
	/** An imp bursts with no cast, as it dies or touches a hero. */
	public get StrikesEnemies(): boolean
}
