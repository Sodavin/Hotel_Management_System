import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Hotel\ConciergeController::index
 * @see app/Http/Controllers/Hotel/ConciergeController.php:17
 * @route '/concierge'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/concierge',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Hotel\ConciergeController::index
 * @see app/Http/Controllers/Hotel/ConciergeController.php:17
 * @route '/concierge'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Hotel\ConciergeController::index
 * @see app/Http/Controllers/Hotel/ConciergeController.php:17
 * @route '/concierge'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Hotel\ConciergeController::index
 * @see app/Http/Controllers/Hotel/ConciergeController.php:17
 * @route '/concierge'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Hotel\ConciergeController::index
 * @see app/Http/Controllers/Hotel/ConciergeController.php:17
 * @route '/concierge'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Hotel\ConciergeController::index
 * @see app/Http/Controllers/Hotel/ConciergeController.php:17
 * @route '/concierge'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Hotel\ConciergeController::index
 * @see app/Http/Controllers/Hotel/ConciergeController.php:17
 * @route '/concierge'
 */
        indexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    index.form = indexForm
/**
* @see \App\Http\Controllers\Hotel\ConciergeController::history
 * @see app/Http/Controllers/Hotel/ConciergeController.php:33
 * @route '/concierge/history'
 */
export const history = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: history.url(options),
    method: 'get',
})

history.definition = {
    methods: ["get","head"],
    url: '/concierge/history',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Hotel\ConciergeController::history
 * @see app/Http/Controllers/Hotel/ConciergeController.php:33
 * @route '/concierge/history'
 */
history.url = (options?: RouteQueryOptions) => {
    return history.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Hotel\ConciergeController::history
 * @see app/Http/Controllers/Hotel/ConciergeController.php:33
 * @route '/concierge/history'
 */
history.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: history.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Hotel\ConciergeController::history
 * @see app/Http/Controllers/Hotel/ConciergeController.php:33
 * @route '/concierge/history'
 */
history.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: history.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Hotel\ConciergeController::history
 * @see app/Http/Controllers/Hotel/ConciergeController.php:33
 * @route '/concierge/history'
 */
    const historyForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: history.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Hotel\ConciergeController::history
 * @see app/Http/Controllers/Hotel/ConciergeController.php:33
 * @route '/concierge/history'
 */
        historyForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: history.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Hotel\ConciergeController::history
 * @see app/Http/Controllers/Hotel/ConciergeController.php:33
 * @route '/concierge/history'
 */
        historyForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: history.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    history.form = historyForm
/**
* @see \App\Http\Controllers\Hotel\ConciergeController::send
 * @see app/Http/Controllers/Hotel/ConciergeController.php:62
 * @route '/concierge/message'
 */
export const send = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: send.url(options),
    method: 'post',
})

send.definition = {
    methods: ["post"],
    url: '/concierge/message',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Hotel\ConciergeController::send
 * @see app/Http/Controllers/Hotel/ConciergeController.php:62
 * @route '/concierge/message'
 */
send.url = (options?: RouteQueryOptions) => {
    return send.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Hotel\ConciergeController::send
 * @see app/Http/Controllers/Hotel/ConciergeController.php:62
 * @route '/concierge/message'
 */
send.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: send.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Hotel\ConciergeController::send
 * @see app/Http/Controllers/Hotel/ConciergeController.php:62
 * @route '/concierge/message'
 */
    const sendForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: send.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Hotel\ConciergeController::send
 * @see app/Http/Controllers/Hotel/ConciergeController.php:62
 * @route '/concierge/message'
 */
        sendForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: send.url(options),
            method: 'post',
        })
    
    send.form = sendForm
/**
* @see \App\Http\Controllers\Hotel\ConciergeController::reset
 * @see app/Http/Controllers/Hotel/ConciergeController.php:97
 * @route '/concierge/reset'
 */
export const reset = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: reset.url(options),
    method: 'post',
})

reset.definition = {
    methods: ["post"],
    url: '/concierge/reset',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Hotel\ConciergeController::reset
 * @see app/Http/Controllers/Hotel/ConciergeController.php:97
 * @route '/concierge/reset'
 */
reset.url = (options?: RouteQueryOptions) => {
    return reset.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Hotel\ConciergeController::reset
 * @see app/Http/Controllers/Hotel/ConciergeController.php:97
 * @route '/concierge/reset'
 */
reset.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: reset.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Hotel\ConciergeController::reset
 * @see app/Http/Controllers/Hotel/ConciergeController.php:97
 * @route '/concierge/reset'
 */
    const resetForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: reset.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Hotel\ConciergeController::reset
 * @see app/Http/Controllers/Hotel/ConciergeController.php:97
 * @route '/concierge/reset'
 */
        resetForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: reset.url(options),
            method: 'post',
        })
    
    reset.form = resetForm
const ConciergeController = { index, history, send, reset }

export default ConciergeController