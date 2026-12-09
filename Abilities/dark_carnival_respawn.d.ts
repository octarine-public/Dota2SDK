// AUTO-GENERATED - do not edit.
/**
 * The respawn a dead hero holds while it has a life left: it comes back when `Hero.RespawnTime`
 * runs out, at `Spot` or where this was cast - within `MaxOffset` of an allied hero or of `Spot`.
 * @example
 * hero.GetAbilityByClass(dark_carnival_respawn)?.UseAbility(ally.Position)
 */
declare class dark_carnival_respawn extends Ability {
	/** How far from an allied hero, or from `Spot`, the point may be. */
	public get MaxOffset(): number
	/**
	 * Where the hero comes back if the respawn is left uncast: the marker the game lays where the
	 * hero died; none while it lives.
	 */
	public get Spot(): Nullable<Vector3>
}
