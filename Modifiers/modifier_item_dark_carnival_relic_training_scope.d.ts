// AUTO-GENERATED - do not edit.
/**
 * Training Scope on Sniper: its stacks are the Captains he killed with Assassinate, each one
 * making Assassinate deal `captain_damage_gain` more and cast `cast_point_reduction_pct` percent
 * faster, up to `max_cast_point_reduction_pct`.
 */
declare class modifier_item_dark_carnival_relic_training_scope extends Modifier {
	/** The damage Assassinate gained from the Captains it killed. */
	public get AssassinateBonusDamage(): number
	/** What Assassinate's cast point is multiplied by after the Captains it killed. */
	public get AssassinateCastPointFactor(): number
}
