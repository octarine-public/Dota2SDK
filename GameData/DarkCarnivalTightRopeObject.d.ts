// AUTO-GENERATED - do not edit.
/**
 * Something flying along a rope of the tightrope sideshow (`DarkCarnivalSDK.TightRopeObjects`):
 * a dagger or a pickup, thrown from one end of a rope (`DarkCarnivalTightRope.Ropes`) toward the
 * other as a linear projectile.
 * @example
 * const daggers = DarkCarnivalSDK.TightRopeObjects.filter(
 * 	object => object.Kind === EDarkCarnivalTightRopeObject.Dagger
 * )
 */
interface DarkCarnivalTightRopeObject {
	/** What it is. */
	readonly Kind: EDarkCarnivalTightRopeObject
	/** The projectile it flies as. */
	readonly Projectile: LinearProjectile
}
