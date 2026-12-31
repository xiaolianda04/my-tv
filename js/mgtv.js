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
        // 分页可能重复返回同一视频。按地址去重，保留同名的预告和正片。
        const seen = new Set();
        const playlist = [];
        for (const e of episodes) {
            if (!e.url) continue;
            const url = e.url.startsWith('/') ? 'https://www.mgtv.com' + e.url : e.url;
            if (seen.has(url)) continue;
            seen.add(url);
            const tags = [e.t4 || e.t1 || '播放'];
            if ((e.corner || []).some(c => c.font === '预' || c.font === '预告')) tags.push('预告');
            if (String(e.isvip) === '1') tags.push('VIP');
            if (e.time) tags.push(e.time);
            playlist.push(clean(tags.join(' ')) + '$' + url);
        }
        VOD = {vod_name:v.info.title, vod_pic:episodes.length ? episodes[0].img : '', vod_content:v.info.desc,
            vod_play_from:'电脑页$$$手机页', vod_play_url:[playlist.join('#'), playlist.join('#')].join('$$$')};
    `,
    play_parse: true,
    // 官方剧集页交由客户端加载，保留查询参数，区分手机与电脑页面。
    lazy: `js:
        const mobile = flag === '手机页';
        const origin = 'https://' + (mobile ? 'm' : 'www') + '.mgtv.com';
        const page = input.replace(/^(https?:)?[/][/](www|m)[.]mgtv[.]com[/]/i, origin + '/');
        input = {parse:1, jx:0, url:page, header:{'User-Agent':mobile ? MOBILE_UA : PC_UA, Referer:origin + '/'}};
    `,
};
