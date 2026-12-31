// 使用公开接口，不在仓库中保存账号或 Cookie。
var rule = {
    title: '芒果TV',
    host: 'https://pianku.api.mgtv.com',
    headers: {'User-Agent':'PC_UA', Referer:'https://www.mgtv.com/'},
    class_name: '电视剧&电影&综艺&动漫&纪录片&少儿',
    class_url: '2&3&1&50&51&10',
    homeUrl: 'https://pianku.api.mgtv.com/rider/list/pcweb/v3?platform=pcweb&channelId=2&pn=1&pc=30&hudong=1&_support=10000000&kind=a1&area=a1',
    url: 'https://pianku.api.mgtv.com/rider/list/pcweb/v3?platform=pcweb&channelId=fyclass&pn=fypage&pc=30&hudong=1&_support=10000000&kind=a1&area=a1',
    detailUrl: 'https://pcweb.api.mgtv.com/episode/list?page=1&size=50&video_id=fyid',
    searchable: 0,
    quickSearch: 0,
    filterable: 0,
    推荐: '*',
    一级: `js:
        const json = JSON.parse(request(input));
        setResult(json.data.hitDocs.filter(v => v.playPartId).map(v => ({title:v.title, img:v.img, desc:v.updateInfo, url:String(v.playPartId)})));
    `,
    二级: `js:
        const json = JSON.parse(request(input));
        const clean = text => String(text || '播放').replace(/[$#]/g,' ');
        const v = json.data;
        let episodes = v.list.length ? v.list : v.series;
        for (let page=2; page<=v.total_page; page++) {
            const more = JSON.parse(request(input.replace('page=1&','page='+page+'&'))).data;
            if (!more || !more.list.length) break;
            episodes = episodes.concat(more.list);
        }
        VOD = {vod_name:v.info.title, vod_pic:episodes[0].img, vod_content:v.info.desc, vod_play_from:'mgtv',
            vod_play_url:episodes.filter(e => e.url).map(e => clean(e.t4 || e.t1)+'$'+(e.url.startsWith('/') ? 'https://www.mgtv.com' : '')+e.url).join('#')};
    `,
    play_parse: true,
    lazy: `js:
        // 保留官方剧集页，由客户端处理网页播放。
        input = {parse:1, jx:0, url:input};
    `
};
