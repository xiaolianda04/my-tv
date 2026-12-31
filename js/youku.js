// 使用公开接口，不在仓库中保存账号或 Cookie。
var rule = {
    title: '优酷',
    host: 'https://search.youku.com',
    headers: {'User-Agent':'PC_UA', Referer:'https://www.youku.com/'},
    class_name: '电视剧&电影&综艺&动漫',
    class_url: '电视剧&电影&综艺&动漫',
    homeUrl: 'https://search.youku.com/api/search?pg=1&keyword=%E7%94%B5%E8%A7%86%E5%89%A7',
    url: 'https://search.youku.com/api/search?pg=fypage&keyword=fyclass',
    detailUrl: 'https://search.youku.com/api/search?appScene=show_episode&showIds=fyid&appCaller=h5',
    searchable: 1,
    quickSearch: 0,
    filterable: 0,
    推荐: '*',
    一级: `js:
        const json = JSON.parse(request(input));
        setResult(json.pageComponentList.map(row => row.commonData).filter(v => v && v.showId && v.sourceName==='优酷' && v.titleDTO).map(v => ({
            title:v.titleDTO.displayName.replace(/<[^>]+>/g,''), img:(v.posterDTO || {}).vThumbUrl, desc:v.stripeBottom, url:String(v.showId)
        })));
    `,
    searchUrl: 'https://search.youku.com/api/search?pg=fypage&keyword=**',
    搜索: `js:
        const json = JSON.parse(request(input));
        setResult(json.pageComponentList.map(row => row.commonData).filter(v => v && v.showId && v.sourceName==='优酷' && v.titleDTO).map(v => ({
            title:v.titleDTO.displayName.replace(/<[^>]+>/g,''), img:(v.posterDTO || {}).vThumbUrl, desc:v.stripeBottom, url:String(v.showId)
        })));
    `,
    二级: `js:
        const json = JSON.parse(request(input));
        const clean = text => String(text || '播放').replace(/[$#]/g,' ');
        const episodes = json.serisesList.filter(e => e.videoId);
        VOD = {vod_name:episodes[0].title, vod_pic:episodes[0].thumbUrl, vod_play_from:'youku',
            vod_play_url:episodes.map(e => clean(e.title)+'$https://v.youku.com/v_show/id_'+e.videoId+'.html').join('#')};
    `,
    play_parse: true,
    lazy: `js:
        // 保留官方剧集页，由客户端处理网页播放。
        input = {parse:1, jx:0, url:input};
    `
};
