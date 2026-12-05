import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\AdminBranchController::update
 * @see app/Http/Controllers/Admin/AdminBranchController.php:11
 * @route '/admin/branch'
 */
export const update = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: update.url(options),
    method: 'post',
})

update.definition = {
    methods: ["post"],
    url: '/admin/branch',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\AdminBranchController::update
 * @see app/Http/Controllers/Admin/AdminBranchController.php:11
 * @route '/admin/branch'
 */
update.url = (options?: RouteQueryOptions) => {
    return update.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\AdminBranchController::update
 * @see app/Http/Controllers/Admin/AdminBranchController.php:11
 * @route '/admin/branch'
 */
update.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: update.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\AdminBranchController::update
 * @see app/Http/Controllers/Admin/AdminBranchController.php:11
 * @route '/admin/branch'
 */
    const updateForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\AdminBranchController::update
 * @see app/Http/Controllers/Admin/AdminBranchController.php:11
 * @route '/admin/branch'
 */
        updateForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(options),
            method: 'post',
        })
    
    update.form = updateForm
const branch = {
    update: Object.assign(update, update),
}

export default branch